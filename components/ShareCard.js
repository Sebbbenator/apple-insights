import Image from "next/image";
import styles from "./ShareCard.module.css";

function Card({ children }) {
  return (
    <article className={styles.card}>
      {children}
      <footer className={styles.footer}>
        <Image src="/share/apple.svg" alt="" width={18} height={22} className={styles.apple} />
        <span className={`${styles.url} semibold`}>APPLEINSIGHTS.DK</span>
      </footer>
    </article>
  );
}

function Stats({ stats }) {
  return (
    <ul className={styles.stats}>
      {stats.map((stat) => (
        <li key={stat.label} className="semibold">
          <span className={`${styles.value} text-gradient-silver`}>{stat.value}</span>
          <span className={styles.label}>{stat.label}</span>
        </li>
      ))}
    </ul>
  );
}

function BigNumber({ value, label }) {
  return (
    <p className={`${styles.big} semibold`}>
      <span className={`${styles.bigValue} text-gradient-silver`}>{value}</span>
      <span className={styles.bigLabel}>{label}</span>
    </p>
  );
}

export function YearCard({ title, stats, image }) {
  return (
    <Card>
      <Image src="/share/card-glow-first.svg" alt="" width={375} height={375} className={`${styles.glow} ${styles.first}`} />
      <Image src="/share/card-glow-second.svg" alt="" width={375} height={375} className={`${styles.glow} ${styles.second}`} />

      <div className={styles.year}>
        <Image src="/share/2026.svg" alt="2026" width={223} height={285} className={styles.yearImage} />
        <img src={image} alt="" className={styles.memoji} />
      </div>

      <div className={styles.info}>
        <Stats stats={stats} />
        <h2 className={`${styles.title} semibold`}>{title}</h2>
      </div>
    </Card>
  );
}

export function ScreenTimeCard({ hours, period, peakHour, bars, apps }) {
  return (
    <Card>
      <div className={styles.screenTime}>
        <h2 className={`${styles.heading} semibold`}>Skærmtid</h2>

        <div className={styles.clock}>
          <div aria-hidden="true">
            {bars.map((bar) => (
              <span
                key={bar.hour}
                className={`${styles.bar} ${bar.peak ? styles.peak : ""}`}
                style={{ "--hour": bar.hour, "--size": bar.size }}
              />
            ))}
          </div>
          <p className={`${styles.circle} semibold`}>
            <span className={styles.period}>{period}</span>
            <span className={`${styles.hour} text-gradient-silver`}>{peakHour}</span>
          </p>
        </div>

        <div className={styles.row}>
          <BigNumber value={hours} label="Timer" />
          <div className={styles.apps}>
            <p className={`${styles.appsLabel} regular`}>Top Apps</p>
            <ol className={styles.appList}>
              {apps.map((app, index) => (
                <li key={app.name} className="regular">
                  <span>{index + 1}. {app.name}</span>
                  {app.icon && <Image src={app.icon} alt="" width={18} height={18} className={styles.appIcon} />}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Card>
  );
}

export function PhotosCard({ title, photos, stats }) {
  return (
    <Card>
      <div className={styles.photos}>
        <h2 className={`${styles.heading} semibold`}>Fotos</h2>
        <div className={styles.photoGroup}>
          <ul className={styles.grid}>
            {photos.map((photo) => (
              <li key={photo.position}>
                <img src={photo.src} alt={photo.alt} className={styles.photo} />
              </li>
            ))}
          </ul>
          <p className={`${styles.photoTitle} semibold text-gradient-silver`}>{title}</p>
        </div>
        <Stats stats={stats} />
      </div>
    </Card>
  );
}

export function HealthCard({ steps, bpm }) {
  return (
    <Card>
      <h2 className={`${styles.heading} semibold`}>Sundhed</h2>
      <div className={styles.heart}>
        <Image src="/homescreen/widgets/heart.svg" alt="" width={304} height={275} className={styles.heartImage} />
      </div>
      <div className={styles.row}>
        <BigNumber value={steps} label="Skridt" />
        <BigNumber value={bpm} label="BPM" />
      </div>
    </Card>
  );
}
