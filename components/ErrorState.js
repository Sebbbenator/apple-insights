"use client";

import { useEffect } from "react";
import StatusScreen from "@/components/StatusScreen";
import { haptic } from "@/lib/haptics";
import styles from "./ErrorState.module.css";

export default function ErrorState({ error, retry, text }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  function handleRetry() {
    haptic("selection");
    retry();
  }

  return (
    <StatusScreen title="Noget gik galt" text={`${text} Tjek din forbindelse, og prøv igen.`}>
      <button type="button" className={styles.retry} onClick={handleRetry}>
        Prøv igen
      </button>
    </StatusScreen>
  );
}
