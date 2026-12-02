"use client";

import { useEffect, useState } from "react";
import { useRive } from "@rive-app/react-webgl2";
import { useReducedMotion } from "motion/react";
import { useFaceTracking } from "@/lib/useFaceTracking";
import styles from "./MemojiFace.module.css";

export default function MemojiFace() {
  const calm = useReducedMotion();
  const [tracking, setTracking] = useState(false);
  const active = tracking && !calm;
  const { videoRef, values, error } = useFaceTracking(active);

  const { rive, RiveComponent } = useRive({
    src: "/rive/memoji-race.riv",
    stateMachines: "State Machine 1",
    autoplay: true,
    autoBind: true,
  });

  useEffect(() => {
    const instance = rive?.viewModelInstance;

    if (!instance) {
      return;
    }

    const still = !active || error;

    for (const name of ["headX", "headY", "blinkL", "blinkR"]) {
      const property = instance.number(name);

      if (property) {
        property.value = still ? 0 : values[name];
      }
    }
  }, [rive, values, active, error]);

  return (
    <div className={styles.memoji}>
      <div className={styles.figure} role="img" aria-label="Din memoji">
        <RiveComponent className={styles.canvas} />
      </div>

      <video ref={videoRef} className={styles.video} playsInline muted aria-hidden="true" />

      {!calm && (
        <button type="button" className={`${styles.button} text-sm semibold`} onClick={() => setTracking(!tracking)}>
          {tracking ? "Stop" : "Følg mit ansigt"}
        </button>
      )}

      {active && error && (
        <p className={`${styles.error} text-xs regular`} role="alert">
          Kameraet kunne ikke startes
        </p>
      )}
    </div>
  );
}
