"use client";

import { useEffect } from "react";
import { haptic, stopHaptic } from "@/lib/haptics";

const beats = 2;

export default function HeartbeatHaptic({ bpm }) {
  useEffect(() => {
    const beatTime = 60000 / bpm;
    const pattern = [
      { delay: beatTime * 0.12, duration: 30, intensity: 1 },
      { delay: beatTime * 0.24 - 30, duration: 30, intensity: 0.6 },
    ];
    let count = 0;
    let timer;

    function beat() {
      haptic(pattern);
      count++;
      if (count < beats) {
        timer = setTimeout(beat, beatTime);
      }
    }

    beat();
    return () => {
      clearTimeout(timer);
      stopHaptic();
    };
  }, [bpm]);

  return null;
}
