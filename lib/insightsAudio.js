const audioPath = "/audio/insights-intro.mp3";
let insightsAudio;

function getInsightsAudio() {
  if (typeof Audio === "undefined") {
    return null;
  }

  if (!insightsAudio) {
    insightsAudio = new Audio(audioPath);
    insightsAudio.preload = "auto";
  }

  return insightsAudio;
}

export function preloadInsightsAudio() {
  getInsightsAudio();
}

export function playInsightsAudio() {
  const audio = getInsightsAudio();
  if (!audio) {
    return;
  }

  audio.currentTime = 0;
  audio.play().catch((error) => {
    console.error(`Could not play the Insights audio at ${audioPath}.`, error);
  });
}
