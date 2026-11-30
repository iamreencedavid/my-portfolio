import Image from "next/image";
import Link from "next/link";
import { about, site } from "@/content/about";
import { contact } from "@/content/contact";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { recommendations } from "@/content/recommendations";
import { SKILL_MAX, skills } from "@/content/skills";
import inventorySales from "@/public/projects/sas-inventory/sales.webp";
import orderingCart from "@/public/projects/sas-ordering/cart.webp";
import attendanceMonitoring from "@/public/projects/sas-attendance/monitoring.webp";
import { icons } from "../_components/icons";
import { external } from "../_components/project";
import { personJsonLd } from "../_components/seo";
import { WorkCard } from "../_components/work-card";

// Person structured data for Google; `<` escaped so the JSON can't close the tag.
const jsonLd = JSON.stringify(
  personJsonLd([contact.github, contact.linkedin]),
).replace(/</g, "\\u003c");

// Headings for each group in content/skills.ts; unknown keys are title-cased.
const skillLabels: Record<string, string> = {
  languages: "Languages",
  management: "Leadership",
  frontend: "Frontend & mobile",
  backend: "Backend",
  databases: "Databases",
  devops: "Cloud & DevOps",
  ai: "AI",
};
const labelFor = (key: string) =>
  skillLabels[key] ?? key.charAt(0).toUpperCase() + key.slice(1);

// Tilted screenshots under About, with a round emoji badge each.
const polaroids = [
  {
    src: inventorySales,
    badge: "📦",
    tilt: "-rotate-4",
    badgeAt: "top-0 -right-4 -translate-y-1/2",
  },
  {
    src: orderingCart,
    badge: "☕",
    tilt: "rotate-3 mt-4",
    badgeAt: "bottom-0 -right-4 translate-y-1/2",
  },
  {
    src: attendanceMonitoring,
    badge: "⏱️",
    tilt: "rotate-4",
    badgeAt: "top-0 left-8 -translate-y-1/2",
  },
];

function SectionHead({
  title,
  link,
}: {
  title: string;
  link?: { href: string; label: string };
}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 className="text-2xl leading-none">{title}</h2>
      {link && (
        <Link
          href={link.href}
          className="link-underline focus-ring text-lg leading-none"
        >
          {link.label}
        </Link>
      )}
    </div>
  );
}

export default function Home() {
  const featured = projects.items.filter((p) => p.featured);
  const { languages, ...groups } = skills;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      {/* Hero */}
      <section className="enter container-site space-y-10 pt-15 pb-12 md:pt-30 md:pb-16">
        <div className="flex items-center gap-4">
          <span
            aria-hidden
            className="flex size-16 shrink-0 items-center justify-center rounded-full bg-foreground text-xl text-background"
          >
            RD
          </span>
          <div>
            <p className="text-lg leading-none">{about.name}</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              {site.available && (
                <span
                  aria-hidden
                  className="size-2 rounded-full bg-success shadow-[0_0_0_3px_color-mix(in_srgb,var(--success)_20%,transparent)]"
                />
              )}
              {about.role.split("|")[0].trim()} · {about.yearsShipping} years
            </p>
          </div>
        </div>
        <div>
          {/* One sentence per line from md up; phones wrap naturally. */}
          <h1 className="text-3xl leading-[1.15] tracking-[-0.01em] text-balance md:text-4xl md:leading-[1.15]">
            {about.headline.split(/(?<=\.)\s+/).map((sentence) => (
              <span key={sentence} className="md:block">
                {sentence}{" "}
              </span>
            ))}
          </h1>
          <p className="mt-5 text-lg leading-7 text-muted-foreground">
            {about.intro}
          </p>
        </div>
        <p className="flex flex-wrap gap-x-6 gap-y-3 text-lg leading-none">
          <a
            href={`mailto:${site.email}`}
            className="link-underline focus-ring"
          >
            {site.email}
          </a>
          <a
            href={contact.resume}
            {...external}
            className="link-underline focus-ring text-muted-foreground"
          >
            Résumé
          </a>
        </p>
      </section>

      {/* Selected work */}
      <section id="work" className="container-wide space-y-10 pb-12 md:pb-16">
        <div className="inset-wide">
          <SectionHead
            title="Selected work"
            link={{ href: "/projects", label: "View all" }}
          />
        </div>
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2">
          {featured.map((p) => (
            <WorkCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      {/* Stack */}
      <section className="container-wide section-y space-y-10">
        <div className="inset-wide">
          <SectionHead title="My stack" />
        </div>
        <ul className="grid grid-cols-5 gap-3 sm:grid-cols-10 sm:gap-4">
          {about.stackTiles.map((t) => (
            <li
              key={t.icon}
              title={t.name}
              className="group pressable relative flex aspect-square items-center justify-center rounded-2xl bg-muted sm:rounded-3xl"
            >
              <span
                aria-hidden
                className="size-7 bg-muted-foreground transition-colors duration-200 sm:size-8 [@media(hover:hover)]:group-hover:bg-foreground"
                style={{
                  mask: `url(/stack/${t.icon}.svg) center / contain no-repeat`,
                  WebkitMask: `url(/stack/${t.icon}.svg) center / contain no-repeat`,
                }}
              />
              <span className="sr-only">{t.name}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* About */}
      <section
        id="about"
        className="container-site section-y space-y-10 scroll-mt-8"
      >
        <h2 className="text-2xl leading-none">About</h2>
        <p className="text-lg leading-7 text-muted-foreground">{about.bio}</p>
        <p className="text-lg leading-7 text-muted-foreground">
          Currently obsessed with {about.obsession}.
        </p>
      </section>
      <div className="container-wide pt-4 pb-8" aria-hidden>
        <div className="flex justify-center gap-2 sm:gap-6">
          {polaroids.map((p, i) => (
            <div
              key={i}
              className={`relative aspect-square w-[min(250px,30vw)] ${p.tilt}`}
            >
              <Image
                src={p.src}
                alt=""
                sizes="250px"
                className="size-full rounded-2xl object-cover object-top-left shadow-[0_8px_24px_rgb(0_0_0/0.1)] sm:rounded-3xl"
              />
              <span
                className={`absolute flex size-10 items-center justify-center rounded-full border border-border bg-background text-base shadow-xs sm:size-14 sm:text-[22px] ${p.badgeAt}`}
              >
                {p.badge}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Experience */}
      <section
        id="experience"
        className="container-site section-y space-y-10 scroll-mt-8"
      >
        <h2 className="text-2xl leading-none">Experience</h2>
        <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {experience.roles.map((r) => (
            <li key={`${r.company}-${r.period}`} className="space-y-3.5">
              <p className="text-lg leading-none">{r.company}</p>
              <p className="text-lg leading-none text-muted-foreground/75">
                {r.title}
              </p>
              <p className="text-lg leading-none text-muted-foreground/75">
                {r.period.replace("—", "–")}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Skills: every group in content/skills.ts */}
      <section
        id="skills"
        className="container-site section-y space-y-10 scroll-mt-8"
      >
        <h2 className="text-2xl leading-none">Skills</h2>
        <div className="gap-x-10 sm:columns-2 md:columns-3">
          <div className="mb-10 break-inside-avoid">
            <h3 className="mb-5 text-lg leading-none">
              {labelFor("languages")}
            </h3>
            <ul className="space-y-3.5">
              {Object.entries(languages).map(([name, level]) => (
                <li
                  key={name}
                  className="flex items-center justify-between gap-4 text-lg leading-none text-muted-foreground"
                >
                  {name}
                  <span
                    className="flex gap-1"
                    role="img"
                    aria-label={`${level} out of ${SKILL_MAX}`}
                  >
                    {Array.from({ length: SKILL_MAX }, (_, i) => (
                      <span
                        key={i}
                        className={`size-1.5 rounded-full ${i < level ? "bg-foreground" : "bg-border"}`}
                      />
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          {Object.entries(groups).map(([key, items]) => (
            <div key={key} className="mb-10 break-inside-avoid">
              <h3 className="mb-5 text-lg leading-none">{labelFor(key)}</h3>
              <ul className="space-y-3.5">
                {items.map((s) => (
                  <li
                    key={s}
                    className="text-lg leading-tight text-muted-foreground"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Recommendations */}
      <section
        id="recommendations"
        className="container-wide section-y space-y-10"
      >
        <div className="inset-wide">
          <SectionHead
            title="Recommendations"
            link={{ href: "/recommendations", label: "Read all" }}
          />
        </div>
        <ul className="divide-y divide-border overflow-hidden rounded-3xl border border-border shadow-xs">
          {recommendations.items.map((r, i) => (
            <li key={r.name}>
              <Link
                href={`/recommendations#r${i + 1}`}
                className="group focus-ring block p-6 transition-colors sm:p-10 [@media(hover:hover)]:hover:bg-muted/50"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-lg leading-snug">
                    {r.name}
                    <span className="text-muted-foreground"> · {r.role}</span>
                  </p>
                  <span className="text-lg transition-transform duration-200 ease-(--ease-out) [@media(hover:hover)]:group-hover:translate-x-1">
                    {icons.arrowRight}
                  </span>
                </div>
                <p className="mt-5 line-clamp-3 leading-7 text-muted-foreground">
                  {r.text.split(/\n\s*\n/)[0]}
                </p>
                <p className="mt-5 text-sm">
                  {r.company} · {r.date}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
