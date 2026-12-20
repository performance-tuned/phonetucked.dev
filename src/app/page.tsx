import Kinds from "./kinds";
import styles from "./page.module.css";

const about = `1 - PT = Lex - Dominique:
open source hardware & software

presently:
- head of infrastructure & systems integrity, ANKLE
- business development manager, Autodesk portfolio`;

export default function Home() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>index of builds by 1 - PT, engineer</h1>
      <div className={styles.about}>
        <p>{about}</p>
        <span className={styles.contact}>
          solutions and services:{"\n"}
          <a href="mailto:one@phonetucked.dev">one@phonetucked.dev</a>
        </span>
      </div>
      <label htmlFor="info" className={styles.outside} aria-label="close" />
      <Kinds />
      <footer className={styles.footer}>
        <label className={styles.info}>
          <input type="checkbox" id="info" className={styles.toggle} />
          info
        </label>
        <span className={styles.dates}>
          <span>last updated 2026 - 12 - 20</span>
        </span>
      </footer>
    </main>
  );
}
