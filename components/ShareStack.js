"use client";

import { useState } from "react";
import ShareButton from "@/components/ShareButton";
import { haptic } from "@/lib/haptics";
import styles from "./ShareStack.module.css";

export default function ShareStack({ cards, labels, texts }) {
  const [front, setFront] = useState(0);

  function show(index) {
    haptic("selection");
    setFront(index);
  }

  return (
    <>
      <div className={styles.stack} onClick={() => show((front + 1) % cards.length)}>
        {cards.map((card, index) => {
          const position = (index - front + cards.length) % cards.length;

          return (
            <div
              key={labels[index]}
              className={`${styles.slot} ${styles[`slot${position}`]}`}
              aria-hidden={position > 0}
            >
              {card}
            </div>
          );
        })}
      </div>

      <div className={styles.dots}>
        {labels.map((label, index) => (
          <button
            key={label}
            type="button"
            className={`${styles.dot} ${index === front ? styles.active : ""}`}
            aria-label={`Vis kortet ${label}`}
            aria-current={index === front}
            onClick={() => show(index)}
          />
        ))}
      </div>

      <div className={styles.share}>
        <ShareButton text={texts[front]} />
      </div>
    </>
  );
}
