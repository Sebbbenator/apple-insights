"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useRive } from "@rive-app/react-webgl2";
import { useReducedMotion } from "motion/react";
import { chapterStarts } from "@/components/ChapterStart";
import { setRiveInput } from "@/lib/rive";
import styles from "./LoadingScreen.module.css";

const stateMachine = "State Machine 1";
const chapters = ["screenTime", "photos", "health"];

export default function LoadingScreen({ chapter, text }) {
  const { image, glow } = chapterStarts[chapter];
  const calm = useReducedMotion();
  const { rive, RiveComponent } = useRive({
    src: "/rive/loading.riv",
    stateMachines: stateMachine,
    autoplay: true,
  });

  useEffect(() => {
    setRiveInput(rive, stateMachine, "chapter", chapters.indexOf(chapter));
  }, [rive, chapter]);

  return (
    <main className={styles.screen}>
      <div className={`radial-${glow} ${styles.glow}`} />
      <div className={styles.icon}>
        <Image src={image} alt="" width={208} height={208} />
        {!calm && <RiveComponent className={styles.rive} aria-hidden="true" />}
      </div>
      <p role="status" className={styles.text}>{text}</p>
    </main>
  );
}
