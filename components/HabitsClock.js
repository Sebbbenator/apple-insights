import styles from "./HabitsClock.module.css";

const hours = Array.from({ length: 24 }, (_, hour) => hour);
const sizes = ["small", "medium", "large", "large", "medium", "small"];

function pad(hour) {
  return String(hour).padStart(2, "0");
}

export default function HabitsClock({ period }) {
  return (
    <div className={`${styles.clock} ${period ? styles[period.id] : ""}`} aria-hidden="true">
      {hours.map((hour) => {
        const step = period ? (hour - period.from + 24) % 24 : null;
        const size = step !== null && step < 6 ? sizes[step] : "";
        return <span key={hour} className={`${styles.bar} ${styles[size] ?? ""}`} style={{ "--hour": hour }} />;
      })}
      <div className={styles.ring}>
        {period && (
          <p key={period.id} className={`${styles.label} semibold`}>
            <span className={styles.name}>{period.name}</span>
            <span className={`${styles.time} text-gradient-silver`}>
              {pad(period.from)}-{pad(period.from + 5)}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
