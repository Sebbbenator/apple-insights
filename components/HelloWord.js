"use client";

import { motion, useReducedMotion } from "motion/react";
import { ease } from "@/lib/motion";

const strokes = [
  { d: "M5.77 124.92C26.43 113.43 45.26 98.66 66.61 73.53C81.15 56.37 88.97 36.77 89.34 23.26C89.53 13.21 84.63 5.58 75.57 5.58C65.52 5.58 59.19 13.21 55.28 30.71C51 49.94 47.84 72.01 39.84 142.77", delay: 0.3, duration: 0.6, ease: "easeIn" },
  { d: "M40.62 135.86C44.72 99.84 60.31 73.54 80.22 73.54C92.13 73.54 99.7 83.03 97.55 96.62C96.34 104.62 94.94 112.81 93.31 122.3C91.4 134.21 96.85 143.52 113.34 143.52C137.4 143.52 163.64 130.15 177.07 109.44C181.65 102.39 183.51 96.06 183.7 89.92C183.88 78.75 177.55 70.38 166.39 70.38C152.24 70.38 141.45 86.38 141.45 106.85C141.45 128.81 153.36 144.26 176.95 144.26C205.67 144.26 229.42 121.33 235.45 88.91C236.48 83.37 237.93 77.52 238.6 71.87", delay: 0.9, duration: 1, ease: "linear" },
  { d: "M238.6 71.87C235.12 101.33 231.65 130.8 228.18 160.27C224.73 189.49 216.08 201.21 203.05 201.21C194.3 201.21 187.98 195.64 187.98 186.69C187.98 174.74 197.05 166.16 217.94 159.71C256.04 147.94 272.09 134.45 281.96 108.9", delay: 1.9, duration: 0.6, ease: "easeOut" },
];

export default function HelloWord({ className }) {
  const calm = useReducedMotion();

  return (
    <svg className={className} viewBox="0 0 288 207" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="hello-stroke">
          <stop stopColor="#b3a0f5" />
          <stop offset="0.115" stopColor="#e18ba8" />
          <stop offset="0.205" stopColor="#ffae65" />
          <stop offset="0.31" stopColor="#efa2b6" />
          <stop offset="0.4" stopColor="#d998d5" />
          <stop offset="0.5" stopColor="#ae80e6" />
          <stop offset="0.625" stopColor="#e9a4de" />
          <stop offset="0.75" stopColor="#d2a4e8" />
          <stop offset="0.875" stopColor="#aba1ff" />
          <stop offset="1" stopColor="#b3a0f5" />
        </linearGradient>
        <linearGradient id="hello-dot">
          <stop stopColor="#ae80e6" />
          <stop offset="1" stopColor="#d2a4e8" />
        </linearGradient>
      </defs>
      <g stroke="url(#hello-stroke)" strokeWidth="11.17" strokeLinecap="round">
        {strokes.map((stroke) => (
          <motion.path
            key={stroke.d}
            d={stroke.d}
            initial={calm ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: { delay: stroke.delay, duration: stroke.duration, ease: stroke.ease },
              opacity: { delay: stroke.delay, duration: 0.01 },
            }}
          />
        ))}
      </g>
      <motion.rect
        x="233"
        y="42.42"
        width="15"
        height="15"
        rx="7.5"
        fill="url(#hello-dot)"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2.55, duration: 0.4, ease: ease.spring }}
      />
    </svg>
  );
}
