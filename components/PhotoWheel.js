"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Avatar from "@/components/Avatar";
import Blitz from "@/components/Blitz";
import MemojiFace from "@/components/MemojiFace";
import { haptic } from "@/lib/haptics";
import { demoMemoji, riveFiles } from "@/lib/memojis";
import { duration, ease } from "@/lib/motion";
import styles from "./PhotoWheel.module.css";

const step = 30;

function shortestSteps(from, to, count) {
  const steps = (((to - from) % count) + count) % count;
  return steps > count / 2 ? steps - count : steps;
}

export default function PhotoWheel({ months, startMonth, name, image }) {
  const startIndex = months.findIndex((item) => item.month === startMonth);
  const [selectedIndex, setSelectedIndex] = useState(startIndex);
  const [turn, setTurn] = useState(startIndex * -step);
  const selected = months[selectedIndex];
  const memoji = image || (name ? null : demoMemoji);
  const calm = useReducedMotion();
  const [tracking, setTracking] = useState(false);

  function select(index) {
    if (index !== selectedIndex) {
      haptic(15);
    }
    setTurn(turn - shortestSteps(selectedIndex, index, months.length) * step);
    setSelectedIndex(index);
  }

  return (
    <main className={styles.screen}>
      <h1 className="sr-only">Dine fotos måned for måned</h1>
      <Blitz />

      <div className={styles.selected} aria-live="polite">
        <AnimatePresence initial={false}>
          <motion.figure
            key={selected.month}
            className={styles.card}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.base, ease: ease.out }}
          >
            <Image
              src={selected.photo.src}
              alt={selected.photo.alt}
              fill
              sizes="380px"
              className={styles.image}
            />
            <figcaption className={styles.label}>
              <span className={`${styles.month} regular`}>{selected.name}</span>
              <span className={`${styles.count} semibold`}>
                {selected.photos.toLocaleString("da-DK")} billeder
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <motion.div
        className={styles.wheel}
        role="group"
        aria-label="Vælg en måned"
        data-vibration-ignore
        initial={false}
        animate={{ rotate: turn }}
        transition={{ type: "spring", bounce: 0.2, duration: duration.slow }}
      >
        {months.map((item, index) => (
          <button
            key={item.month}
            type="button"
            className={styles.thumb}
            style={{ "--angle": `${index * step}deg` }}
            aria-label={`${item.name}, ${item.photos.toLocaleString("da-DK")} billeder`}
            aria-pressed={index === selectedIndex}
            onClick={() => select(index)}
          >
            <Image src={item.photo.src} alt="" fill sizes="80px" className={styles.image} />
            <label className={styles.haptic} aria-hidden="true">
              <input type="checkbox" switch="" tabIndex={-1} onClick={(event) => event.stopPropagation()} />
            </label>
          </button>
        ))}
      </motion.div>

      <div className={styles.avatar}>
        {riveFiles[memoji] ? (
          <MemojiFace src={riveFiles[memoji]} tracking={tracking} />
        ) : (
          <Avatar name={name} image={image} size="xl" />
        )}
      </div>

      {riveFiles[memoji] && !calm && (
        <button
          type="button"
          className={styles.face}
          aria-label="Lad din memoji følge dit ansigt"
          aria-pressed={tracking}
          onClick={() => setTracking(!tracking)}
        >
          <Image
            src={tracking ? "/icons/scan-face-active.svg" : "/icons/scan-face.svg"}
            alt=""
            width={60}
            height={60}
            className={styles.faceIcon}
          />
        </button>
      )}
    </main>
  );
}
