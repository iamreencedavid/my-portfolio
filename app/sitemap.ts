import type { MetadataRoute } from "next";
import { site } from "@/content/about";
import { projects } from "@/content/projects";
import { projectHref } from "./_components/project";

// The home page, the two listing pages and every project page.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1 },
    { path: "/projects", priority: 0.8 },
    { path: "/recommendations", priority: 0.8 },
    ...projects.items.map((p) => ({
      path: projectHref(p.slug),
      priority: 0.6,
    })),
  ];
  return pages.map(({ path, priority }) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
