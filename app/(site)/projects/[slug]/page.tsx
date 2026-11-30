import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/about";
import { projects } from "@/content/projects";
import { icons } from "../../../_components/icons";
import {
  displayName,
  external,
  projectHref,
} from "../../../_components/project";
import { Screenshots } from "../../../_components/screenshots";
import { pageMetadata } from "../../../_components/seo";

// Only the projects in content/projects.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.items.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.items.find((item) => item.slug === slug);
  return pageMetadata({
    title: p ? displayName(p.name) : slug,
    description: p?.description ?? site.description,
    path: projectHref(slug),
  });
}

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="text-2xl leading-none">{children}</h2>;
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const { items } = projects;
  const index = items.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const p = items[index];
  const prev = items[index - 1];
  const next = items[index + 1];
  const logo = p.cover?.style === "logo" ? p.cover : undefined;

  return (
    <>
      <section className="enter container-site space-y-10 pt-15 pb-12 md:pt-30 md:pb-16">
        <Link
          href="/projects"
          className="link-underline focus-ring inline-flex items-center gap-2 text-lg leading-none text-muted-foreground"
        >
          {icons.arrowLeft} All projects
        </Link>
        <div>
          {p.category && (
            <p className="mb-4 text-sm text-muted-foreground">{p.category}</p>
          )}
          <h1 className="text-3xl leading-none md:text-4xl">
            {displayName(p.name)}
          </h1>
          <p className="mt-5 text-lg leading-7 text-muted-foreground">
            {p.description}
          </p>
          {p.summary && (
            <p className="mt-5 text-lg leading-7 text-muted-foreground">
              {p.summary}
            </p>
          )}
        </div>
        <ul className="flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <li
              key={t}
              className="rounded-full bg-muted px-3 py-1.5 text-sm leading-none text-muted-foreground"
            >
              {t}
            </li>
          ))}
        </ul>
        {p.live && (
          <p className="text-lg leading-none">
            <a
              href={p.live}
              {...external}
              className="link-underline focus-ring inline-flex items-center gap-1.5"
            >
              Live site {icons.arrowUpRight}
            </a>
          </p>
        )}
      </section>

      {logo && (
        <div className="container-wide pb-12 md:pb-16">
          <div className="flex h-62 items-center justify-center rounded-3xl border border-border bg-white px-12 shadow-xs min-[480px]:h-80">
            <Image
              src={logo.src}
              alt={logo.alt}
              sizes="320px"
              className="h-auto w-full max-w-72"
            />
          </div>
        </div>
      )}

      {p.features && (
        <section className="container-site section-y space-y-10">
          <Heading>Highlights</Heading>
          <ul className="flex flex-wrap gap-2">
            {p.features.map((f) => (
              <li
                key={f.label}
                className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-muted-foreground"
              >
                <span className="text-foreground">{icons[f.icon]}</span>
                {f.label}
              </li>
            ))}
          </ul>
        </section>
      )}

      {p.highlights && (
        <section className="container-site section-y space-y-10">
          <Heading>Features</Heading>
          <div className="gap-x-10 sm:columns-2">
            {p.highlights.map((group, i) => (
              <div key={group.title ?? i} className="mb-10 break-inside-avoid">
                {group.title && (
                  <h3 className="mb-5 text-lg leading-none">{group.title}</h3>
                )}
                <ul className="space-y-3.5">
                  {group.items.map((entry) => (
                    <li
                      key={entry}
                      className="text-lg leading-snug text-muted-foreground"
                    >
                      {entry}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {p.skills && (
        <section className="container-site section-y space-y-10">
          <Heading>Skills</Heading>
          <ul className="gap-x-10 sm:columns-2">
            {p.skills.map((skill) => (
              <li
                key={skill}
                className="mb-3.5 break-inside-avoid text-lg leading-snug text-muted-foreground"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>
      )}

      {p.screenshots && (
        <section className="container-wide section-y space-y-10">
          <div className="inset-wide">
            <Heading>Screenshots</Heading>
          </div>
          <Screenshots items={p.screenshots} />
        </section>
      )}

      {/* Previous / next project, hidden at the ends of the list. */}
      <nav aria-label="Projects" className="container-site section-y">
        <div className="grid grid-cols-2 gap-4 border-t border-border pt-10">
          {prev ? (
            <Link href={projectHref(prev.slug)} className="group focus-ring">
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                {icons.arrowLeft} Previous
              </span>
              <span className="link-underline mt-3 block text-lg leading-snug">
                {displayName(prev.name)}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={projectHref(next.slug)}
              className="group focus-ring text-right"
            >
              <span className="flex items-center justify-end gap-2 text-sm text-muted-foreground">
                Next {icons.arrowRight}
              </span>
              <span className="link-underline mt-3 block text-lg leading-snug">
                {displayName(next.name)}
              </span>
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}
