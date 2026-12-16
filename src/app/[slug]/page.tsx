import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { builds, type Slide } from "@/content/builds";
import { galleries } from "@/content/galleries";
import { projects } from "@/content/projects";
import Gallery from "./gallery";
import styles from "./page.module.css";

export default async function Page({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const slides = builds[slug];
  const photos = galleries[slug];
  if (!project || (!slides && !photos)) notFound();

  return (
    <main className={styles.page}>
      <Link href="/" aria-label="back" className={styles.back}>
        {"<"}
      </Link>
      {slides?.map((slide) => (
        <Section key={slide.image.file} slug={slug} slide={slide} />
      ))}
      {photos && (
        <section className={styles.slide}>
          <Gallery slug={slug} photos={photos} />
          <Foot name={project.name} />
        </section>
      )}
    </main>
  );
}

function Section({ slug, slide }: { slug: string; slide: Slide }) {
  const { image } = slide;
  const src = `/${slug}/${image.file}`;
  return (
    <section
      className={slide.full ? `${styles.slide} ${styles.full}` : styles.slide}
    >
      <a
        href={image.href ?? src}
        target="_blank"
        rel="noreferrer"
        className={styles.image}
      >
        <Image
          src={src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          sizes={slide.full ? "100vw" : "(max-width: 640px) 100vw, 66vw"}
        />
      </a>
      {slide.text && <Text text={slide.text} />}
      {slide.name && <Foot name={slide.name} links={slide.links} />}
    </section>
  );
}

function Text({ text }: { text: string }) {
  const [lead, ...rest] = text.split("\n\n");
  return (
    <p className={styles.text}>
      <b>{lead}</b>
      {rest.map((part) => `\n\n${part}`)}
    </p>
  );
}

function Foot({ name, links = [] }: { name: string; links?: Slide["links"] }) {
  return (
    <div className={styles.foot}>
      <h1 className={styles.name}>{name}</h1>
      {links.map((link) => (
        <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
          {link.label}
        </a>
      ))}
    </div>
  );
}
