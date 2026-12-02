import { builds } from "@/content/builds";
import { galleries } from "@/content/galleries";
import Kinds from "./kinds";
import styles from "./page.module.css";

const about = `1 - PT is an engineer of open-source hardware and real-time software. the work ranges from circuit boards to web apps built for clients, and favors making each part from the ground up over taking it off the shelf. a parallel practice in business development keeps the other side in view: how technology reaches, and stays with, the people who use it.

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
          <span>upd 2026 - 12 - 02</span>
        </span>
      </footer>
    </main>
  );
}
