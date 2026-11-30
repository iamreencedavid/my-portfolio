// Shared by the home page, the projects page, the project pages and the sitemap.
export const projectHref = (slug: string) => `/projects/${slug}`;

// Props for an external link that opens in a new tab (e.g. "Live site ↗").
export const external = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

// "Jane Doe" -> "JD"; at most two letters.
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

// Lowercase slugs like "digital-central" read better as "Digital Central".
export const displayName = (name: string) =>
  name === name.toLowerCase()
    ? name.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : name;
