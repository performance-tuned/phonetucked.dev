import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { type CSSProperties, Fragment, type ReactNode } from "react";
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
        <Link href="/" aria-label="back">
          {"<"}
        </Link>
      </header>
      {build && (
        <>
          {build.readme && <Readme text={build.readme} repo={build.repo} />}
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

function Readme({ text, repo }: { text: string; repo?: string }) {
  return (
    <pre className={styles.readme}>
      {text
        .replace(/^# /gm, "")
        .split(/\n*```\w*\n([\s\S]*?)\n```\n*/)
        .map((chunk, f) =>
          f % 2 ? (
            <span key={f} className={styles.block}>
              {chunk}
            </span>
          ) : (
            <Fragment key={f}>
              {chunk.split(/\n*((?:^\|.*\|$\n?)+)\n*/m).map((block, i) =>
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
                          .map((cell) => cell.trim().replaceAll("`", "")),
                      )}
                  />
                ) : (
                  inline(block, repo)
                ),
              )}
            </Fragment>
          ),
        )}
    </pre>
  );
}

function Grid({ rows }: { rows: string[][] }) {
  const cells = rows.map((row) => row.map((cell) => wrap(cell)));
  const widths = (rows[0] ?? []).map((_, c) =>
    Math.max(...cells.flatMap((row) => (row[c] ?? []).map((l) => l.length))),
  );
  const rule = `+${widths.map((w) => "-".repeat(w + 2)).join("+")}+\n`;
  const lines = cells.flatMap((row, r) => {
    const height = Math.max(...row.map((cell) => cell.length));
    const text = Array.from({ length: height }, (_, k) => ({
      r,
      parts: row.map((cell, c) => (cell[k] ?? "").padEnd(widths[c] ?? 0)),
    }));
    return r === 0 ? [...text, null] : text; // null = rule under the header
  });
  const shade = (r: number, c: number) =>
    r === 0 ? styles.head : c === 0 ? styles[`shade${(r - 1) % 4}`] : undefined;

  return (
    <span className={styles.table}>
      <span aria-hidden>
        <span className={styles.rule}>{rule}</span>
        {lines.map((line, n) =>
          line ? (
            <Fragment key={n}>
              {line.parts.map((part, c) => (
                <Fragment key={c}>
                  <span className={styles.rule}>{c ? " | " : "| "}</span>
                  <span className={shade(line.r, c)}>{part}</span>
                </Fragment>
              ))}
              <span className={styles.rule}>{" |\n"}</span>
            </Fragment>
          ) : (
            <span key={n} className={styles.rule}>
              {rule}
            </span>
          ),
        )}
        <span className={styles.rule}>{rule}</span>
      </span>
      <span className={styles.sr} role="table">
        {rows.map((row, r) => (
          <span key={r} role="row">
            {row.map((cell, c) => (
              <span key={c} role={r === 0 ? "columnheader" : "cell"}>
                {cell}
              </span>
            ))}
          </span>
        ))}
      </span>
    </span>
  );
}

function wrap(text: string, max = 32) {
  const lines = [""];
  for (const word of text.split(" ")) {
    const last = lines[lines.length - 1];
    if (last && last.length + 1 + word.length > max) lines.push(word);
    else lines[lines.length - 1] = last ? `${last} ${word}` : word;
  }
  return lines;
}

const INLINE =
  /(!!.+?!!|\*\*.+?\*\*|^## .*$|`[^`]+`|\[[^\]]+\]\([^)]+\)|\*[^*\n]+\*)/m;

function inline(text: string, repo?: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.startsWith("## "))
      return (
        <b key={i} className={styles.heading}>
          {part.slice(3)}
        </b>
      );
    if (part.startsWith("!!"))
      return (
        <b key={i} className={styles.accent}>
          {inline(part.slice(2, -2), repo)}
        </b>
      );
    if (part.startsWith("**"))
      return <b key={i}>{inline(part.slice(2, -2), repo)}</b>;
    if (part.startsWith("`"))
      return (
        <code key={i} className={styles.code}>
          {part.slice(1, -1)}
        </code>
      );
    if (part.startsWith("[")) {
      const [, label = "", href = ""] = /^\[(.+)\]\((.+)\)$/.exec(part) ?? [];
      return (
        <a
          key={i}
          href={/^https?:/.test(href) ? href : `${repo ?? ""}${href}`}
          target="_blank"
          rel="noreferrer"
          className={styles.link}
        >
          {inline(label, repo)}
        </a>
      );
    }
    return <i key={i}>{inline(part.slice(1, -1), repo)}</i>;
  });
}
