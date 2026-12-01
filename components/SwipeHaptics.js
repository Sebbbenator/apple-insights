"use client";

import { useEffect, useRef } from "react";
import { hapticDrag } from "@/lib/haptics";

export default function SwipeHaptics() {
  const ref = useRef(null);

  useEffect(() => {
    const area = ref.current.parentElement;
    area.setAttribute("data-haptic-drag", "");
    area.style.isolation = "isolate";
    return hapticDrag(area);
  }, []);

  return <span ref={ref} hidden />;
}
