import styles from "./HabitsClock.module.css";

const hours = Array.from({ length: 24 }, (_, hour) => hour);

export default function HabitsClock() {
  return (
    <div className={styles.clock} aria-hidden="true">
      {hours.map((hour) => (
        <span key={hour} className={styles.bar} style={{ "--hour": hour }} />
      ))}
      <div className={styles.ring} />
    </div>
  );
}
