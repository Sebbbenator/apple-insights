const sounds = {};

function getSound(src) {
  if (!sounds[src]) {
    sounds[src] = new Audio(src);
    sounds[src].preload = "auto";
  }
  return sounds[src];
}

export function preloadSound(src) {
  getSound(src);
}

export function playSound(src) {
  if (localStorage.getItem("sound") === "off") {
    return;
  }
  const sound = getSound(src);
  sound.currentTime = 0;
  sound.play().catch(() => {});
}

export function stopSound(src) {
  const sound = sounds[src];
  if (sound) {
    sound.pause();
    sound.currentTime = 0;
  }
}
