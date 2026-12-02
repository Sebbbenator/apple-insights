"use client";

import { useEffect } from "react";
import { motion } from "motion/react";
import { haptic, prefersReducedMotion } from "@/lib/haptics";
import { ease } from "@/lib/motion";
import styles from "./SlotNumber.module.css";

const spinDelay = 0.6;
const spinStagger = 0.15;
const spinTime = 1.5;
const tickTime = 80;

function Reel({ digit, index }) {
  const steps = 10 + digit;
  const cells = Array.from({ length: steps + 1 }, (_, cell) => cell % 10);

  return (
    <span className={styles.window}>
      <motion.span
        className={styles.reel}
        initial={{ y: 0 }}
        animate={{ y: `${(-100 * steps) / (steps + 1)}%` }}
        transition={{ duration: spinTime, delay: spinDelay + index * spinStagger, ease: ease.out }}
      >
        {cells.map((cell, position) => (
          <span key={position} className="text-gradient-silver">{cell}</span>
        ))}
      </motion.span>
    </span>
  );
}

export default function SlotNumber({ value }) {
  const text = value.toLocaleString("da-DK");

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const endTime = (spinDelay + (text.length - 1) * spinStagger + spinTime) * 1000;
    let ticker;

    const start = setTimeout(() => {
      ticker = setInterval(() => haptic(10, { intensity: 0.4 }), tickTime);
    }, spinDelay * 1000);

    const end = setTimeout(() => {
      clearInterval(ticker);
      haptic(30, { intensity: 0.8 });
    }, endTime);

    return () => {
      clearTimeout(start);
      clearTimeout(end);
      clearInterval(ticker);
    };
  }, [text]);

  return (
    <span className={styles.number}>
      <span className="sr-only">{text}</span>
      <span className={styles.reels} aria-hidden="true">
        {text.split("").map((char, index) =>
          char >= "0" && char <= "9" ? (
            <Reel key={index} digit={Number(char)} index={index} />
          ) : (
            <span key={index} className="text-gradient-silver">{char}</span>
          )
        )}
      </span>
    </span>
  );
}
