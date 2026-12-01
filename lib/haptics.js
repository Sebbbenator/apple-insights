import { WebHaptics } from "web-haptics";

let haptics = null;

function getHaptics() {
  if (!haptics && typeof window !== "undefined") {
    haptics = new WebHaptics();
  }
  return haptics;
}

export function haptic(input, options) {
  if (localStorage.getItem("haptics") === "off") {
    return;
  }
  getHaptics().trigger(input, options);
}

export function stopHaptic() {
  if (haptics) {
    haptics.cancel();
  }
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
