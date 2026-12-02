import { preload } from "react-dom";
import Instruction from "@/components/Instruction";
import ProgressBar from "@/components/ProgressBar";

export default function InsightsLayout({ children }) {
  preload("/audio/riser-apple-insights.mp3", { as: "audio" });
  preload("/audio/riser-burst-apple-insights.mp3", { as: "audio" });

  return (
    <>
      {children}
      <ProgressBar />
      <Instruction />
    </>
  );
}
