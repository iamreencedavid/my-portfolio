"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { contact } from "@/content/contact";
import { iconButton, navIcons } from "./nav-icons";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/", label: "Home", icon: navIcons.home },
  { href: "/projects", label: "Projects", icon: navIcons.projects },
  { href: "/#about", label: "About", icon: navIcons.about },
  {
    href: "/recommendations",
    label: "Recommendations",
    icon: navIcons.recommendations,
  },
];

const current = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

export function SiteNav() {
  const pathname = usePathname();

  return (
    <header className="container-site">
      <nav
        aria-label="Primary"
        className="mt-5 flex items-center justify-between gap-4 md:mt-8"
      >
        <ul className="flex items-center gap-3">
          {links.map((l) => {
            const active = current(pathname, l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-label={l.label}
                  title={l.label}
                  aria-current={active ? "page" : undefined}
                  className={`${iconButton} aria-[current=page]:bg-foreground aria-[current=page]:text-background`}
                >
                  {l.icon}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={`${iconButton} max-[380px]:hidden`}
          >
            {navIcons.linkedin}
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${iconButton} w-auto ps-2 pe-4`}
          >
            {navIcons.github}
            GitHub
          </a>
        </div>
      </nav>
    </header>
  );
}
