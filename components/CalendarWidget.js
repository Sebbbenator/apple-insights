import styles from "./CalendarWidget.module.css";

const events = [
  { title: "Tage til eksamen", time: "12.00–15.00" },
  { title: "Fejre juleferie", time: "17.00–00.00" },
];

export default function CalendarWidget() {
  return (
    <figure className={styles.widget}>
      <div className={styles.card}>
        <p className={styles.weekday}>Mandag</p>
        <p className={styles.day}>26</p>
        <ul className={styles.events}>
          {events.map((event) => (
            <li key={event.title} className={styles.event}>
              <span className={styles.title}>{event.title}</span>
              <span className={styles.eventTime}>{event.time}</span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className={styles.caption}>Kalender</figcaption>
    </figure>
  );
}
