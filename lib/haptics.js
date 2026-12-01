import { cancel, haptic as vibrate } from "vibration";

export { hapticDrag } from "vibration";

export function haptic(input, options) {
  try {
    if (localStorage.getItem("haptics") === "off") {
      return false;
    }
    if (typeof input === "number" && options?.intensity) {
      return vibrate([{ duration: input, intensity: options.intensity }]);
    }
    return vibrate(input);
  } catch {
    return false;
  }
}

export function stopHaptic() {
  cancel();
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
