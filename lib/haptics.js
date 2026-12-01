import { cancel, haptic as vibrate } from "vibration";

export { hapticDrag } from "vibration";

export function haptic(input, options) {
  if (localStorage.getItem("haptics") === "off") {
    return;
  }
  if (typeof input === "number" && options?.intensity) {
    vibrate([{ duration: input, intensity: options.intensity }]);
  } else {
    vibrate(input);
  }
}

export function stopHaptic() {
  cancel();
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
