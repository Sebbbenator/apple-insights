"use client";

import { useEffect, useRef } from "react";
import { haptic, hapticDrag } from "@/lib/haptics";
import styles from "./HeartbeatHaptic.module.css";

function heartbeat(beat, delay = 0) {
  return [
    { delay: delay, duration: 30, intensity: 1 },
    { delay: beat * 0.24 - 30, duration: 30, intensity: 0.6 },
  ];
}

export default function HeartbeatHaptic({ bpm }) {
  const button = useRef(null);
  const timer = useRef(null);
  const beat = 60000 / bpm;
  const valid = bpm > 0;

  useEffect(() => {
    if (valid) {
      haptic(heartbeat(beat, beat * 0.12));
    }
    const detach = hapticDrag(button.current);
    const current = timer;
    return () => {
      detach();
      clearTimeout(current.current);
    };
  }, [beat, valid]);

  function playBeat() {
    if (valid) {
      haptic(heartbeat(beat));
    }
  }

  function startHold() {
    clearTimeout(timer.current);
    playBeat();
    timer.current = setTimeout(startHold, beat);
  }

  function stopHold() {
    clearTimeout(timer.current);
  }

  return (
    <button
      ref={button}
      type="button"
      className={styles.button}
      aria-label="Mærk din puls"
      onPointerDown={startHold}
      onPointerUp={stopHold}
      onPointerLeave={stopHold}
      onPointerCancel={stopHold}
      onClick={(event) => event.detail === 0 && playBeat()}
    />
  );
}
