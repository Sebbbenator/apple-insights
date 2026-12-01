"use client";

import { useEffect, useRef } from "react";
import { haptic } from "@/lib/haptics";
import styles from "./HeartbeatHaptic.module.css";

const beats = 2;

function playHeartbeat(bpm, timer) {
  if (!(bpm > 0)) {
    return;
  }

  const beatTime = 60000 / bpm;
  const pattern = [
    { delay: beatTime * 0.12, duration: 30, intensity: 1 },
    { delay: beatTime * 0.24 - 30, duration: 30, intensity: 0.6 },
  ];
  let count = 0;

  function beat() {
    haptic(pattern);
    count++;
    if (count < beats) {
      timer.current = setTimeout(beat, beatTime);
    }
  }

  clearTimeout(timer.current);
  beat();
}

export default function HeartbeatHaptic({ bpm }) {
  const timer = useRef(null);

  useEffect(() => {
    const current = timer;
    playHeartbeat(bpm, current);
    return () => clearTimeout(current.current);
  }, [bpm]);

  return (
    <button
      type="button"
      className={styles.button}
      aria-label="Mærk din puls"
      onClick={() => playHeartbeat(bpm, timer)}
    />
  );
}
