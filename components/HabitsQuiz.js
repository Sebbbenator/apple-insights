"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import LetterTitle from "@/components/LetterTitle";
import HabitsClock from "@/components/HabitsClock";
import { haptic } from "@/lib/haptics";
import styles from "./HabitsQuiz.module.css";

const choicesDelay = 1.2;
const waitTime = 750;

export default function HabitsQuiz({ periods }) {
  const [chosen, setChosen] = useState(null);
  const [preview, setPreview] = useState(null);
  const router = useRouter();
  const calm = useReducedMotion();
  const delay = calm ? 0 : choicesDelay;

  function choose(id) {
    haptic("selection");
    setChosen(id);
  }

  useEffect(() => {
    if (!chosen) {
      return;
    }
    const timer = setTimeout(() => router.push(`/insights/vaner/svar?gaet=${chosen}`), waitTime);
    return () => clearTimeout(timer);
  }, [chosen, router]);

  return (
    <main className={styles.screen}>
      <div className={`radial-indigo ${styles.glow} ${styles.top}`} />
      <div className={`radial-indigo ${styles.glow} ${styles.bottom}`} />

      <div className={styles.content}>
        <LetterTitle text="Hvor godt kender du dine skærmvaner" className={styles.title} />

        <HabitsClock period={periods.find((period) => period.id === (chosen ?? preview))} />

        <motion.div
          className={styles.choices}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            opacity: { duration: 0.4, delay: delay, ease: [0.09, 0.55, 0.5, 1] },
            scale: { duration: 0.78, delay: delay, ease: [0.15, 0.52, 0.5, 1] },
            y: { duration: 1, delay: delay, ease: [0.3, -1.2, 0.45, 1] },
          }}
        >
          {periods.map((period) => (
            <button
              key={period.id}
              type="button"
              className={`${styles.choice} ${chosen && chosen !== period.id ? styles.dimmed : ""} regular`}
              aria-pressed={chosen === period.id}
              disabled={chosen !== null}
              onClick={() => choose(period.id)}
              onMouseEnter={() => setPreview(period.id)}
              onMouseLeave={() => setPreview(null)}
              onFocus={() => setPreview(period.id)}
              onBlur={() => setPreview(null)}
            >
              {period.name}
            </button>
          ))}
        </motion.div>
      </div>
    </main>
  );
}
