import type { Metadata } from "next";
import { recommendations } from "@/content/recommendations";
import { icons } from "../../_components/icons";
import { external, initials } from "../../_components/project";
import { pageMetadata } from "../../_components/seo";

export const metadata: Metadata = pageMetadata({
  title: "Recommendations",
  description:
    "What colleagues and managers say about working with Reence David.",
  path: "/recommendations",
});

export default function Recommendations() {
  const { items } = recommendations;

  return (
    <>
      <section className="enter container-site space-y-5 pt-15 pb-12 md:pt-30 md:pb-16">
        <h1 className="text-3xl leading-none md:text-4xl">Recommendations</h1>
        <p className="text-lg leading-7 text-muted-foreground">
          What colleagues and managers say about working with me.
        </p>
      </section>

      <section className="container-wide pb-12 md:pb-16">
        <ol className="divide-y divide-border overflow-hidden rounded-3xl border border-border shadow-xs">
          {items.map((r, i) => (
            <li
              key={r.name}
              id={`r${i + 1}`}
              className="scroll-mt-8 p-6 sm:p-10"
            >
              <article>
                <header className="flex items-center gap-4">
                  <span
                    aria-hidden
                    className="flex size-12 shrink-0 items-center justify-center rounded-full bg-muted text-sm"
                  >
                    {initials(r.name)}
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-lg leading-none">{r.name}</h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {r.role}, {r.company}
                    </p>
                  </div>
                </header>
                <blockquote className="mt-6 space-y-4 text-lg leading-7 text-muted-foreground">
                  {r.text.split(/\n\s*\n/).map((para, j) => (
                    <p key={j}>{para}</p>
                  ))}
                </blockquote>
                <footer className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
                  <span className="text-muted-foreground">
                    {r.relationship} · {r.date}
                  </span>
                  {r.url && (
                    <a
                      href={r.url}
                      {...external}
                      className="link-underline focus-ring inline-flex items-center gap-1"
                    >
                      View on LinkedIn {icons.arrowUpRight}
                    </a>
                  )}
                </footer>
              </article>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
