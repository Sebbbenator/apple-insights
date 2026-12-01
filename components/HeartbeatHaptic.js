"use client";

import { useEffect } from "react";
import { haptic } from "@/lib/haptics";
import styles from "./HeartbeatHaptic.module.css";

function playHeartbeat(bpm) {
  if (!(bpm > 0)) {
    return;
  }

  const beat = 60000 / bpm;
  const lub = { duration: 30, intensity: 1 };
  const dub = { duration: 30, intensity: 0.6 };

  haptic([
    { ...lub, delay: beat * 0.12 },
    { ...dub, delay: beat * 0.24 - 30 },
    { ...lub, delay: beat * 0.76 - 30 },
    { ...dub, delay: beat * 0.24 - 30 },
  ]);
}

export default function HeartbeatHaptic({ bpm }) {
  useEffect(() => {
    playHeartbeat(bpm);
  }, [bpm]);

  return (
    <button
      type="button"
      className={styles.button}
      aria-label="Mærk din puls"
      onClick={() => playHeartbeat(bpm)}
    />
  );
}
