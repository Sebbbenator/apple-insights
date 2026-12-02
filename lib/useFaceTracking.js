"use client";

import { useEffect, useRef, useState } from "react";
import { FaceLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";

const wasmUrl = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3/wasm";
const modelUrl =
  "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";
const maxAngle = 15;
const smoothing = 0.3;
const blinkStart = 0.35;
const blinkRange = 0.2;
const mouthStart = 0.05;
const mouthRange = 0.4;
const browStart = 0.15;
const browRange = 0.4;
const moveRange = 8;
const neutralDistance = 45;
const scaleRange = 15;
const cameraTimeout = 10000;
const rest = { headX: 0, headY: 0, headTilt: 0, headMoveX: 0, headScale: 0, blinkL: 0, blinkR: 0, mouthOpen: 0, browUp: 0 };

function clamp(value) {
  return Math.max(-100, Math.min(100, value));
}

function toDegrees(radians) {
  return (radians * 180) / Math.PI;
}

function blendshape(categories, name) {
  return categories.find((item) => item.categoryName === name)?.score ?? 0;
}

function threshold(score, start, range) {
  return Math.max(0, Math.min(1, (score - start) / range)) * 100;
}

function brows(categories) {
  const inner = blendshape(categories, "browInnerUp");
  const outer = (blendshape(categories, "browOuterUpLeft") + blendshape(categories, "browOuterUpRight")) / 2;
  return (inner + outer) / 2;
}

function readFace(result) {
  const categories = result.faceBlendshapes?.[0]?.categories;
  const matrix = result.facialTransformationMatrixes?.[0]?.data;

  if (!categories || !matrix) {
    return null;
  }

  const yaw = toDegrees(Math.asin(Math.max(-1, Math.min(1, -matrix[2]))));
  const pitch = toDegrees(Math.atan2(matrix[6], matrix[10]));
  const roll = toDegrees(Math.atan2(matrix[1], matrix[0]));

  return {
    headX: clamp((yaw / maxAngle) * 100),
    headY: clamp((pitch / maxAngle) * 100),
    headTilt: clamp((roll / maxAngle) * 100),
    headMoveX: clamp((matrix[12] / moveRange) * 100),
    headScale: clamp(((neutralDistance + matrix[14]) / scaleRange) * 100),
    blinkL: threshold(blendshape(categories, "eyeBlinkRight"), blinkStart, blinkRange),
    blinkR: threshold(blendshape(categories, "eyeBlinkLeft"), blinkStart, blinkRange),
    mouthOpen: threshold(blendshape(categories, "jawOpen"), mouthStart, mouthRange),
    browUp: threshold(brows(categories), browStart, browRange),
  };
}

function lerp(from, to) {
  return {
    headX: from.headX + (to.headX - from.headX) * smoothing,
    headY: from.headY + (to.headY - from.headY) * smoothing,
    headTilt: from.headTilt + (to.headTilt - from.headTilt) * smoothing,
    headMoveX: from.headMoveX + (to.headMoveX - from.headMoveX) * smoothing,
    headScale: from.headScale + (to.headScale - from.headScale) * smoothing,
    blinkL: to.blinkL,
    blinkR: to.blinkR,
    mouthOpen: from.mouthOpen + (to.mouthOpen - from.mouthOpen) * smoothing,
    browUp: from.browUp + (to.browUp - from.browUp) * smoothing,
  };
}

export function useFaceTracking(enabled) {
  const videoRef = useRef(null);
  const [values, setValues] = useState(rest);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const video = videoRef.current;
    let stream = null;
    let landmarker = null;
    let frame = 0;
    let timer = 0;
    let timedOut = false;
    let stopped = false;
    let current = rest;

    function track() {
      if (stopped || !video || !landmarker) {
        return;
      }

      if (video.readyState >= 2) {
        const target = readFace(landmarker.detectForVideo(video, performance.now()));

        if (target) {
          current = lerp(current, target);
          setValues(current);
        }
      }

      frame = requestAnimationFrame(track);
    }

    async function start() {
      try {
        setError(null);
        timer = setTimeout(() => {
          timedOut = true;
          setError(new Error("Kameraet svarede ikke"));
        }, cameraTimeout);

        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
        clearTimeout(timer);

        if (stopped || timedOut) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        video.srcObject = stream;
        await video.play();

        const vision = await FilesetResolver.forVisionTasks(wasmUrl);
        landmarker = await FaceLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: modelUrl },
          outputFaceBlendshapes: true,
          outputFacialTransformationMatrixes: true,
          runningMode: "VIDEO",
          numFaces: 1,
        });

        if (stopped) {
          landmarker.close();
          return;
        }

        frame = requestAnimationFrame(track);
      } catch (cause) {
        clearTimeout(timer);

        if (!stopped && !timedOut) {
          setError(cause);
        }
      }
    }

    start();

    return () => {
      stopped = true;
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      stream?.getTracks().forEach((track) => track.stop());
      landmarker?.close();

      if (video) {
        video.srcObject = null;
      }

      setValues(rest);
    };
  }, [enabled]);

  return { videoRef, values, error };
}
