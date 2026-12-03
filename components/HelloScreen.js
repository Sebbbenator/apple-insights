"use client";

import { motion } from "motion/react";
import HelloWord from "@/components/HelloWord";
import { duration, ease } from "@/lib/motion";
import styles from "./HelloScreen.module.css";

const nameDelay = 2.7;

export default function HelloScreen({ name }) {
  return (
    <main className={styles.screen}>
      <div className={`radial-purple ${styles.glow} ${styles.top}`} />
      <div className={`radial-purple ${styles.glow} ${styles.bottom}`} />

      <h1 className={styles.hello} aria-label={name ? `Hej ${name}` : "Hej"}>
        <HelloWord className={styles.word} />
        {name && (
          <motion.span
            className={`${styles.name} text-gradient-silver`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: nameDelay, duration: duration.slow, ease: ease.out }}
          >
            {name}
          </motion.span>
        )}
      </h1>

      <div className={styles.outro}>
        <p className={styles.title}>Endnu et år er gået</p>
        <p className={styles.text}>Lad os tage et kig tilbage i tiden</p>
      </div>
    </main>
  );
}
