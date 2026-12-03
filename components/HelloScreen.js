"use client";

import { motion } from "motion/react";
import HelloWord from "@/components/HelloWord";
import { duration, ease } from "@/lib/motion";
import styles from "./HelloScreen.module.css";

const nameDelay = 2.7;
const helloOut = 4;
const titleDelay = 4.7;
const textDelay = 5.4;
const rise = { opacity: 0, y: 16 };
const risen = { opacity: 1, y: 0 };

function riseAfter(delay) {
  return { delay: delay, duration: duration.slow, ease: ease.out };
}

export default function HelloScreen({ name }) {
  return (
    <main className={styles.screen}>
      <div className={`radial-purple ${styles.glow} ${styles.top}`} />
      <div className={`radial-purple ${styles.glow} ${styles.bottom}`} />

      <motion.h1
        className={styles.hello}
        aria-label={name ? `Hej ${name}` : "Hej"}
        animate={{ opacity: 0 }}
        transition={{ delay: helloOut, duration: duration.slow, ease: ease.inOut }}
      >
        <HelloWord className={styles.word} />
        {name && (
          <motion.span
            className={`${styles.name} text-gradient-silver`}
            initial={rise}
            animate={risen}
            transition={riseAfter(nameDelay)}
          >
            {name}
          </motion.span>
        )}
      </motion.h1>

      <div className={styles.outro}>
        <motion.p className={styles.title} initial={rise} animate={risen} transition={riseAfter(titleDelay)}>
          Endnu et år er gået
        </motion.p>
        <motion.p className={styles.text} initial={rise} animate={risen} transition={riseAfter(textDelay)}>
          Lad os tage et kig tilbage i tiden
        </motion.p>
      </div>
    </main>
  );
}
