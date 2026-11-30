import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { pageMetadata } from "../../_components/seo";
import { WorkCard } from "../../_components/work-card";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Selected work by Reence David, from e-commerce to fintech platforms.",
  path: "/projects",
});

export default function Projects() {
  const { items } = projects;

  return (
    <>
      <section className="enter container-site space-y-5 pt-15 pb-12 md:pt-30 md:pb-16">
        <h1 className="text-3xl leading-none md:text-4xl">Projects</h1>
        <p className="text-lg leading-7 text-muted-foreground">
          {items.length} projects, from e-commerce and fintech platforms to
          products I build end to end.
        </p>
      </section>

      <section className="container-wide pb-12 md:pb-16">
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2">
          {items.map((p) => (
            <WorkCard key={p.slug} p={p} />
          ))}
        </div>
      </section>
    </>
  );
}
