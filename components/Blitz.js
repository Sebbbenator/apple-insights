"use client";

import { useEffect } from "react";
import { haptic, prefersReducedMotion } from "@/lib/haptics";
import { duration } from "@/lib/motion";
import styles from "./Blitz.module.css";

const spots = ["first", "second", "third"];

export default function Blitz() {
  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const flashTime = duration.hero * 1000;
    const first = setTimeout(() => haptic("rigid"), flashTime * 0.1);
    const second = setTimeout(() => haptic("rigid"), flashTime * 0.4);

    return () => {
      clearTimeout(first);
      clearTimeout(second);
    };
  }, []);

  return spots.map((spot) => (
    <div key={spot} className={`radial-white ${styles.glow} ${styles[spot]}`} />
  ));
}
