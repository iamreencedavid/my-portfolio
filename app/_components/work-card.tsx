import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { icons } from "./icons";
import { displayName, projectHref } from "./project";

// Two cards per row from 640px; the image is about half the 920px column.
const sizes = "(min-width: 640px) 450px, 100vw";

function Media({ p }: { p: Project }) {
  const cover = p.cover;

  if (!cover) {
    return (
      <div className="flex h-full items-center justify-center bg-muted text-6xl text-muted-foreground">
        {icons[p.icon]}
      </div>
    );
  }

  if (cover.style === "logo") {
    // Brand logos keep a white card in both themes.
    return (
      <div className="flex h-full items-center justify-center bg-white px-12">
        <Image
          src={cover.src}
          alt={cover.alt}
          sizes="320px"
          className="h-auto w-full max-w-72 transition-transform duration-500 ease-(--ease-out) [@media(hover:hover)]:group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (cover.style === "phone") {
    return (
      <div className="flex h-full items-end justify-center bg-muted">
        <Image
          src={cover.src}
          alt={cover.alt}
          sizes="240px"
          placeholder="blur"
          className="h-[86%] w-auto rounded-t-2xl object-cover object-top shadow-[0_10px_30px_rgb(0_0_0/0.12)] transition-transform duration-500 ease-(--ease-out) [@media(hover:hover)]:group-hover:-translate-y-1.5"
        />
      </div>
    );
  }

  return (
    <Image
      src={cover.src}
      alt={cover.alt}
      sizes={sizes}
      placeholder="blur"
      className="h-full w-full object-cover object-top-left transition-transform duration-500 ease-(--ease-out) [@media(hover:hover)]:group-hover:scale-[1.03]"
    />
  );
}

// Echo-style project card: rounded image well, then name and one-liner.
export function WorkCard({ p }: { p: Project }) {
  return (
    <Link
      href={projectHref(p.slug)}
      className="group focus-ring block rounded-3xl"
    >
      <div className="h-62 overflow-hidden rounded-3xl border border-border shadow-xs min-[480px]:h-80">
        <Media p={p} />
      </div>
      <div className="px-3 pt-5 sm:px-10">
        <h3 className="text-lg leading-none">{displayName(p.name)}</h3>
        <p className="mt-3 text-lg leading-7 text-muted-foreground">
          {p.description}
        </p>
      </div>
    </Link>
  );
}
