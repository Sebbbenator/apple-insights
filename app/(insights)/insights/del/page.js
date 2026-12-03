import Image from "next/image";
import { HealthCard, PhotosCard, ScreenTimeCard, YearCard } from "@/components/ShareCard";
import ShareStack from "@/components/ShareStack";
import StatusScreen from "@/components/StatusScreen";
import { getCurrentProfile } from "@/lib/auth";
import { getInsights } from "@/lib/insights";
import { demoMemoji } from "@/lib/memojis";
import { getPhotos } from "@/lib/photos";
import { screenApps } from "@/lib/screenApps";
import styles from "./page.module.css";

export const metadata = {
  title: "Del dit 2026",
};

function formatNumber(number) {
  return number.toLocaleString("da-DK");
}

function formatSteps(steps) {
  if (steps < 1000000) {
    return formatNumber(steps);
  }
  return `${(steps / 1000000).toLocaleString("da-DK", { maximumFractionDigits: 1 })} mio`;
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export default async function SharePage() {
  const [insights, profile, selfies] = await Promise.all([
    getInsights(),
    getCurrentProfile(),
    getPhotos("selfie"),
  ]);
  const habits = insights?.screenTime.habits;

  if (!insights || !habits) {
    return (
      <StatusScreen
        title="Ingen data endnu"
        text="Vi har ikke nogen data om dit 2026 endnu. Prøv igen senere."
      />
    );
  }

  const { screenTime, photos, health } = insights;
  const title = photos.lens.title;
  const hours = formatNumber(Math.round(screenTime.totalMinutes / 60));
  const steps = formatSteps(health.steps);
  const maxMinutes = Math.max(...habits.hours.map((row) => row.minutes));
  const bars = habits.hours.map((row) => ({
    hour: row.hour,
    size: row.minutes / maxMinutes,
    peak: (row.hour - habits.peakWindow.from + 24) % 24 < 3,
  }));
  const apps = screenTime.apps.slice(0, 5).map((row) => ({
    name: row.app,
    icon: screenApps[row.app]?.icon ?? null,
  }));
  const yearStats = [
    { label: "Timer", value: hours },
    { label: "Billeder", value: formatNumber(photos.total) },
    { label: "Skridt", value: steps },
  ];
  const photoStats = [
    { label: "Billeder", value: formatNumber(photos.total) },
    { label: `I ${capitalize(photos.topMonth.name)}`, value: formatNumber(photos.topMonth.photos) },
    { label: `I ${photos.topPlace.place}`, value: formatNumber(photos.topPlace.photos) },
  ];
  const summary = yearStats.map((stat) => `${stat.value} ${stat.label.toLowerCase()}`).join(", ");
  const texts = [
    `${title}. Mit 2026: ${summary}.`,
    `Mit 2026 på skærmen: ${hours} timer. ${habits.peakPeriod.definite} er min prime time, og ${apps[0].name} er min favorit-app.`,
    `${title}. ${formatNumber(photos.total)} billeder i 2026, flest i ${photos.topMonth.name} og i ${photos.topPlace.place}.`,
    `Mit 2026 i Sundhed: ${steps} skridt og en gennemsnitspuls på ${health.heartRate.average} BPM.`,
  ];

  const cards = [
    <YearCard key="year" title={title} stats={yearStats} image={profile?.image ?? demoMemoji} />,
    <ScreenTimeCard
      key="screen-time"
      hours={hours}
      period={habits.peakPeriod.definite}
      peakHour={`Kl. ${String(habits.peakHour).padStart(2, "0")}:00`}
      bars={bars}
      apps={apps}
    />,
    <PhotosCard key="photos" title={title} photos={selfies.slice(0, 6)} stats={photoStats} />,
    <HealthCard key="health" steps={steps} bpm={health.heartRate.average} />,
  ];

  return (
    <main className={styles.screen}>
      <Image src="/share/glow.svg" alt="" width={889} height={889} className={styles.glow} />
      <h1 className="sr-only">Del dit 2026</h1>

      <ShareStack cards={cards} labels={["Dit år", "Skærmtid", "Fotos", "Sundhed"]} texts={texts} />
    </main>
  );
}
