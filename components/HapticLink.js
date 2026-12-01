"use client";

import Link from "next/link";
import { haptic } from "@/lib/haptics";

export default function HapticLink(props) {
  return <Link {...props} onClick={() => haptic("selection")} />;
}
