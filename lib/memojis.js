export const demoMemoji = "/memoji/Race.png";

export const memojis = ["/memoji/Bki.png", "/memoji/Nkkr.png", "/memoji/Race.png"];

export const riveFiles = {
  "/memoji/Race.png": "/rive/memoji-race.riv",
  "/memoji/Bki.png": "/rive/bki.riv",
  "/memoji/Nkkr.png": "/rive/nkkr.riv",
};

export function randomMemoji() {
  return memojis[Math.floor(Math.random() * memojis.length)];
}
