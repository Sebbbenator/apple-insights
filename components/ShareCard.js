import Image from "next/image";
import styles from "./ShareCard.module.css";

export default function ShareCard({ title, stats, image }) {
  return (
    <article className={styles.card}>
      <Image src="/share/card-glow-first.svg" alt="" width={375} height={375} className={`${styles.glow} ${styles.first}`} />
      <Image src="/share/card-glow-second.svg" alt="" width={375} height={375} className={`${styles.glow} ${styles.second}`} />

      <div className={styles.year}>
        <Image src="/share/2026.svg" alt="2026" width={223} height={285} className={styles.yearImage} />
        <img src={image} alt="" className={styles.memoji} />
      </div>

      <div className={styles.info}>
        <ul className={styles.stats}>
          {stats.map((stat) => (
            <li key={stat.label} className="semibold">
              <span className={`${styles.value} text-gradient-silver`}>{stat.value}</span>
              <span className={styles.label}>{stat.label}</span>
            </li>
          ))}
        </ul>
        <h2 className={`${styles.title} semibold`}>{title}</h2>
      </div>

      <footer className={styles.footer}>
        <Image src="/share/apple.svg" alt="" width={18} height={22} className={styles.apple} />
        <span className={`${styles.url} semibold`}>APPLEINSIGHTS.DK</span>
      </footer>
    </article>
  );
}
