import Image from "next/image";
import SwipeHaptics from "@/components/SwipeHaptics";
import styles from "./ChapterStart.module.css";

export const chapterStarts = {
  screenTime: {
    title: "Skærmtid",
    image: "/homescreen/icons/screentime.svg",
    description: "Swipe, scroll, repeat.",
    glow: "indigo",
  },
  photos: {
    title: "Fotos",
    image: "/homescreen/icons/photos.svg",
    description: "Dit år i billeder",
    glow: "white",
  },
  health: {
    title: "Sundhed",
    image: "/homescreen/icons/health.svg",
    description: "Hvert skridt tæller",
    glow: "pink",
  },
};

const glowSpots = {
  indigo: ["indigoTop", "indigoTopSoft", "indigoBottom", "indigoBottomSoft"],
  white: ["whiteFirst", "whiteSecond", "whiteThird"],
  pink: ["pinkCenter"],
};

export default function ChapterStart({
  eyebrow,
  title,
  image,
  description,
  glow,
}) {
  return (
    <main aria-label={title} className={styles.screen}>
      <SwipeHaptics />
      {glowSpots[glow].map((spot) => (
        <div
          key={spot}
          className={`radial-${glow} ${styles.glow} ${styles[spot]}`}
        />
      ))}
      <div className={styles.content}>
        <Image
          src={image}
          alt=""
          width={208}
          height={208}
          className={styles.icon}
        />
        <h1 className={`${styles.title} text-gradient-silver`}>{title}</h1>
        <p className={styles.description}>{description}</p>
      </div>
    </main>
  );
}
