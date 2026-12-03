import HelloWord from "@/components/HelloWord";
import styles from "./HelloScreen.module.css";

export default function HelloScreen({ name }) {
  return (
    <main className={styles.screen}>
      <div className={`radial-purple ${styles.glow} ${styles.top}`} />
      <div className={`radial-purple ${styles.glow} ${styles.bottom}`} />

      <h1 className={styles.hello} aria-label={name ? `Hej ${name}` : "Hej"}>
        <HelloWord className={styles.word} />
        {name && <span className={`${styles.name} text-gradient-silver`}>{name}</span>}
      </h1>

      <div className={styles.outro}>
        <p className={styles.title}>Endnu et år er gået</p>
        <p className={styles.text}>Lad os tage et kig tilbage i tiden</p>
      </div>
    </main>
  );
}
