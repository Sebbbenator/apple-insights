"use client";

import { useEffect } from "react";
import Link from "next/link";
import { haptic } from "@/lib/haptics";
import { playInsightsAudio, preloadInsightsAudio } from "@/lib/insightsAudio";

export default function HapticLink(props) {
  const { href, onClick, ...linkProps } = props;
  const startsInsights = href === "/insights";

  useEffect(() => {
    if (startsInsights) {
      preloadInsightsAudio();
    }
  }, [startsInsights]);

  function handleClick(event) {
    haptic("selection");
    onClick?.(event);

    if (startsInsights) {
      playInsightsAudio();
    }
  }

  return <Link {...linkProps} href={href} onClick={handleClick} />;
}
