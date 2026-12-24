import Kinds from "./kinds";
import styles from "./page.module.css";

const about = `1 - PT = Lex - Dominique Joaquin:
Open source hardware & software

Presently:
- Head of Infrastructure & Systems Integrity, ANKLE
- Business Development Manager, Autodesk Portfolio`;

export default function Home() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Index of builds by 1 - PT, engineer</h1>
      <div className={styles.about}>
        <p>{about}</p>
        <span className={styles.contact}>
          Solutions and services:{"\n"}
          <a href="mailto:one@phonetucked.dev">one@phonetucked.dev</a>
        </span>
      </div>
      <label htmlFor="info" className={styles.outside} aria-label="close" />
      <Kinds />
      <footer className={styles.footer}>
        <label className={styles.info}>
          <input type="checkbox" id="info" className={styles.toggle} />
          Info
        </label>
        <span className={styles.dates}>
          <span>Last updated 2026 - 12 - 24</span>
        </span>
      </footer>
    </main>
  );
}
