import Image from "next/image";
import HapticLink from "./HapticLink";
import SiriGlow from "./SiriGlow";
import glowStyles from "./SiriGlow.module.css";
import styles from "./SettingsBanner.module.css";

export default function SettingsBanner({ widget }) {
  return (
    <HapticLink href={widget.href} sound="/audio/insights-intro.mp3" className={styles.banner}>
      <Image src={widget.src} alt={widget.alt} width={330} height={100} className={styles.image} priority />
      <SiriGlow className={glowStyles.widget} splash={false} />
    </HapticLink>
  );
}
