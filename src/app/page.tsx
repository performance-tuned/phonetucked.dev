import { builds } from "@/content/builds";
import { galleries } from "@/content/galleries";
import Kinds from "./kinds";
import styles from "./page.module.css";

const about = `engineer of open-source hardware, certified by the Open Source Hardware Association, and real-time software. combining technical depth with enterprise commercial strategy, bringing a builder's perspective to how technology is sold and supported.

presently:
- head of infrastructure & systems integrity, ANKLE
- business development manager, Autodesk portfolio`;

export default function Home() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>
        index of builds by{" "}
        <label className={styles.name}>
          <input type="checkbox" className={styles.toggle} />1 - PT
        </label>
        , engineer
      </h1>
      <p className={styles.about}>{about}</p>
      <Kinds pages={[...Object.keys(builds), ...Object.keys(galleries)]} />
      <footer className={styles.footer}>
        <a href="mailto:one@phonetucked.dev">one@phonetucked.dev</a>
        <span className={styles.dates}>
          <span>pub 2025 - 06 - 09</span>
          <span>upd 2026 - 11 - 30</span>
        </span>
      </footer>
    </main>
  );
}
