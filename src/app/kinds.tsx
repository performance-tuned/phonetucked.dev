import Link from "next/link";
import { connection } from "next/server";
import type { CSSProperties } from "react";
import { projects } from "@/content/projects";
import styles from "./kinds.module.css";

export default async function Kinds({ pages }: { pages: string[] }) {
  await connection();

  return (
    <ul className={styles.list}>
      {scatter(projects).map(({ item: project, x, y }) => (
        <li
          key={project.slug}
          style={{ "--x": `${x}%`, "--y": y } as CSSProperties}
        >
          {project.external ? (
            <a href={project.external.url} target="_blank" rel="noreferrer">
              {project.name}
            </a>
          ) : pages.includes(project.slug) ? (
            <Link href={`/${project.slug}`}>{project.name}</Link>
          ) : (
            project.name
          )}
        </li>
      ))}
    </ul>
  );
}

function scatter<T>(items: T[]) {
  return shuffle(items).map((item) => ({
    item,
    x: Math.round(Math.random() * 100),
    y: Math.round(Math.random() * 100),
  }));
}

function shuffle<T>(items: T[]) {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}
