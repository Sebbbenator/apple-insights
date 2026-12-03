import Image from "next/image";
import ShareButton from "@/components/ShareButton";
import ShareCard from "@/components/ShareCard";
import StatusScreen from "@/components/StatusScreen";
import { getCurrentProfile } from "@/lib/auth";
import { getInsights } from "@/lib/insights";
import { demoMemoji } from "@/lib/memojis";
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

export default async function SharePage() {
  const [insights, profile] = await Promise.all([getInsights(), getCurrentProfile()]);

  if (!insights) {
    return (
      <StatusScreen
        title="Ingen data endnu"
        text="Vi har ikke nogen data om dit 2026 endnu. Prøv igen senere."
      />
    );
  }

  const title = insights.photos.lens.title;
  const stats = [
    { label: "Timer", value: formatNumber(Math.round(insights.screenTime.totalMinutes / 60)) },
    { label: "Billeder", value: formatNumber(insights.photos.total) },
    { label: "Skridt", value: formatSteps(insights.health.steps) },
  ];
  const summary = stats.map((stat) => `${stat.value} ${stat.label.toLowerCase()}`).join(", ");

  return (
    <main className={styles.screen}>
      <Image src="/share/glow.svg" alt="" width={889} height={889} className={styles.glow} />
      <h1 className="sr-only">Del dit 2026</h1>

      <div className={styles.stack}>
        <ShareCard title={title} stats={stats} image={profile?.image ?? demoMemoji} />
      </div>

      <div className={styles.share}>
        <ShareButton text={`${title}. Mit 2026: ${summary}.`} />
      </div>
    </main>
  );
}
