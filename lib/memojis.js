export const demoMemoji = "/memoji/Race.png";

export const memojis = ["/memoji/Bki.png", "/memoji/Nkkr.png", "/memoji/Race.png"];

export const riveFiles = {
  "/memoji/Race.png": "/rive/memoji-race.riv",
  "/memoji/Bki.png": "/rive/memoji-bki.riv",
  "/memoji/Nkkr.png": "/rive/memoji-nkkr.riv",
};

export function randomMemoji() {
  return memojis[Math.floor(Math.random() * memojis.length)];
}
