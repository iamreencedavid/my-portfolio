import { site } from "@/content/about";
import { contact } from "@/content/contact";
import { SiteNav } from "../_components/site-nav";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteNav />
      <main className="flex-1">{children}</main>

      <footer
        id="contact"
        className="container-site section-y pb-16 text-center"
      >
        <p className="text-muted-foreground">{contact.tagline}</p>
        <p className="mt-6 text-2xl leading-none">
          <a
            href={`mailto:${site.email}`}
            className="link-underline focus-ring"
          >
            {site.email}
          </a>
        </p>
        <p className="mt-6 text-sm text-muted-foreground">
          {contact.replyNote} · Philippines, UTC+8 · ©{" "}
          {new Date().getFullYear()} {site.brand}
        </p>
      </footer>
    </>
  );
}
