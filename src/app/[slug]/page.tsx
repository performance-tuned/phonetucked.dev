import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { type CSSProperties, Fragment } from "react";
import { builds } from "@/content/builds";
import { galleries } from "@/content/galleries";
import { projects } from "@/content/projects";
import Gallery from "./gallery";
import styles from "./page.module.css";

export default async function Page({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const build = builds[slug];
  const photos = galleries[slug];
  if (!project || (!build && !photos)) notFound();

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/">{"< back"}</Link>
        <h1>{project.name}</h1>
      </header>
      {build && (
        <>
          {build.readme && <Readme text={build.readme} accent={build.accent} />}
          {build.links.length > 0 && (
            <ul className={styles.links}>
              {build.links.map((link) => (
                <li key={link.url}>
                  <a href={link.url} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <div
            className={
              build.wide ? `${styles.shots} ${styles.wide}` : styles.shots
            }
          >
            {build.shots.map((shot) => (
              <a
                key={shot.file}
                href={shot.href ?? `/${slug}/${shot.file}`}
                target="_blank"
                rel="noreferrer"
                style={{ "--ratio": shot.width / shot.height } as CSSProperties}
              >
                <Image
                  src={`/${slug}/${shot.file}`}
                  width={shot.width}
                  height={shot.height}
                  alt={shot.alt}
                  sizes={
                    build.shots.length === 1
                      ? "100vw"
                      : "(max-width: 640px) 100vw, 33vw"
                  }
                />
              </a>
            ))}
          </div>
          {build.embed && (
            <iframe
              className={styles.embed}
              src={build.embed}
              title={project.name}
              loading="lazy"
              allowFullScreen
            />
          )}
        </>
      )}
      {photos && <Gallery slug={slug} photos={photos} />}
    </main>
  );
}

function Readme({ text, accent }: { text: string; accent?: string }) {
  return (
    <pre className={styles.readme}>
      {text
        .replace(/^# /gm, "")
        .split(/\n*((?:^\|.*\|$\n?)+)\n*/m)
        .map((block, i) =>
          i % 2 ? (
            <Grid
              key={i}
              rows={block
                .trim()
                .split("\n")
                .map((row) =>
                  row
                    .slice(1, -1)
                    .split("|")
                    .map((cell) => cell.trim()),
                )}
            />
          ) : (
            inline(block, accent)
          ),
        )}
    </pre>
  );
}

const RAMP = ["#999999", "#b3b3b3", "#cccccc", "#ffffff"];

function wrap(text: string, max = 32) {
  const lines = [""];
  for (const word of text.split(" ")) {
    const last = lines[lines.length - 1];
    if (last && last.length + 1 + word.length > max) lines.push(word);
    else lines[lines.length - 1] = last ? `${last} ${word}` : word;
  }
  return lines;
}

function Grid({ rows }: { rows: string[][] }) {
  const cells = rows.map((row) => row.map((cell) => wrap(cell)));
  const widths = (rows[0] ?? []).map((_, c) =>
    Math.max(...cells.flatMap((row) => (row[c] ?? []).map((l) => l.length))),
  );
  const rule = (l: string, m: string, r: string) => (
    <span className={styles.rule}>
      {l + widths.map((w) => "-".repeat(w + 2)).join(m) + r}
      {"\n"}
    </span>
  );
  return (
    <span className={styles.table}>
      {rule("+", "+", "+")}
      {cells.map((row, r) => (
        <Fragment key={r}>
          {Array.from(
            { length: Math.max(...row.map((cell) => cell.length)) },
            (_, k) => (
              <Fragment key={k}>
                {row.map((cell, c) => (
                  <Fragment key={c}>
                    <span className={styles.rule}>{c ? " | " : "| "}</span>
                    <span
                      style={{
                        color:
                          r === 0
                            ? "var(--ac)"
                            : c === 0
                              ? RAMP[(r - 1) % RAMP.length]
                              : undefined,
                      }}
                    >
                      {(cell[k] ?? "").padEnd(widths[c] ?? 0)}
                    </span>
                  </Fragment>
                ))}
                <span className={styles.rule}>{" |\n"}</span>
              </Fragment>
            ),
          )}
          {r === 0 && rule("+", "+", "+")}
        </Fragment>
      ))}
      {rule("+", "+", "+")}
    </span>
  );
}

function inline(text: string, accent?: string) {
  return text.split(/(\*\*.+?\*\*|^## .*$)/m).map((part, i) =>
    i % 2 ? (
      <b key={i} className={part === accent ? styles.accent : undefined}>
        {part.startsWith("## ") ? part.slice(3) : part.slice(2, -2)}
      </b>
    ) : (
      part
    ),
  );
}
