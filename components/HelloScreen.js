"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import HelloWord from "@/components/HelloWord";
import { duration, ease } from "@/lib/motion";
import styles from "./HelloScreen.module.css";

const nameDelay = 2.7;
const helloOut = 4;
const titleDelay = 4.7;
const textDelay = 5.4;
const waitTime = 2.5;
const leaveAt = textDelay + duration.slow + waitTime;
const rise = { opacity: 0, y: 16 };
const risen = { opacity: 1, y: 0 };

function riseAfter(delay) {
  return { delay: delay, duration: duration.slow, ease: ease.out };
}

export default function HelloScreen({ name }) {
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const leave = setTimeout(() => setLeaving(true), leaveAt * 1000);
    const next = setTimeout(
      () => router.push("/insights/introduction"),
      (leaveAt + duration.slow) * 1000
    );
    return () => {
      clearTimeout(leave);
      clearTimeout(next);
    };
  }, [router]);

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

      <motion.div
        className={styles.outro}
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{ duration: duration.slow, ease: ease.inOut }}
      >
        <motion.p className={styles.title} initial={rise} animate={risen} transition={riseAfter(titleDelay)}>
          Endnu et år er gået
        </motion.p>
        <motion.p className={styles.text} initial={rise} animate={risen} transition={riseAfter(textDelay)}>
          Lad os tage et kig tilbage i tiden
        </motion.p>
      </motion.div>
    </main>
  );
}
