"use client";

import { useEffect } from "react";
import Link from "next/link";
import { haptic } from "@/lib/haptics";
import { playSound, preloadSound } from "@/lib/sound";

export default function HapticLink({ sound, onClick, ...props }) {
  useEffect(() => {
    if (sound) {
      preloadSound(sound);
    }
  }, [sound]);

  function handleClick(event) {
    haptic("selection");
    onClick?.(event);

    if (sound) {
      playSound(sound);
    }
  }

  return <Link {...props} onClick={handleClick} />;
}
