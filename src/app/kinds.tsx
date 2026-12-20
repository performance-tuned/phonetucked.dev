import Image from "next/image";
import { connection } from "next/server";
import type { CSSProperties } from "react";
import { builds, type Build } from "@/content/builds";
import { projects } from "@/content/projects";
import styles from "./kinds.module.css";

// mostly steel (its six sampled steps) with two graphite, one per node
const palette = [
  "#d6dee6", "#aab6c2", "#8a8e93", "#818e9d",
  "#5a6876", "#3a3e43", "#384350", "#18202a",
];

function colorOf(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return palette[i % palette.length];
}

export default async function Kinds() {
  await connection();

  return (
    <>
      <input
        type="radio"
        name="node"
        id="node-none"
        className={styles.toggle}
      />
      <label
        htmlFor="node-none"
        className={styles.outside}
        aria-label="close"
      />
      <ul className={styles.list}>
        {scatter(projects).map(({ item: project, x, y }) => {
          const build = builds[project.slug];
          return (
            <li
              key={project.slug}
              style={
                {
                  "--x": `${x}%`,
                  "--y": y,
                  "--c": colorOf(project.slug),
                } as CSSProperties
              }
            >
              {project.external ? (
                <a href={project.external.url} target="_blank" rel="noreferrer">
                  {project.name}
                </a>
              ) : build ? (
                <>
                  <input
                    type="radio"
                    name="node"
                    id={`node-${project.slug}`}
                    className={styles.toggle}
                    data-node
                  />
                  <label htmlFor={`node-${project.slug}`}>{project.name}</label>
                  <Inside slug={project.slug} build={build} />
                </>
              ) : (
                project.name
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Inside({ slug, build }: { slug: string; build: Build }) {
  const [lead, ...rest] = build.text?.split("\n\n") ?? [];
  return (
    <div className={styles.inside}>
      {lead && (
        <p>
          <b>{lead}</b>
          {rest.map((part) => `\n\n${part}`)}
        </p>
      )}
      {build.links && (
        <p className={styles.links}>
          {build.links.map((link) => (
            <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </p>
      )}
      {build.images?.map((image) => {
        const src = `/${slug}/${image.file}`;
        return (
          <a
            key={image.file}
            href={image.href ?? src}
            target="_blank"
            rel="noreferrer"
          >
            <Image
              src={src}
              width={image.width}
              height={image.height}
              alt={image.alt}
              sizes="(max-width: 640px) 100vw, 720px"
            />
          </a>
        );
      })}
    </div>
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
