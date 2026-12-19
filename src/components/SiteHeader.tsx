import Link from "next/link";
import { MobileMenu } from "@/components/MobileMenu";
import { siteName } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/submit-project", label: "Submit Project" },
] as const;

const focusClassName =
  "rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

const linkClassName = `${focusClassName} hover:underline`;

export function SiteHeader() {
  return (
    <header className="relative border-b border-black/10 px-6 py-4">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
        <Link className={`${focusClassName} min-w-0 text-lg font-bold`} href="/">
          {siteName}
        </Link>
        <nav aria-label="Main">
          <div className="hidden gap-6 md:flex">
            {links.map(({ href, label }) => (
              <Link key={href} className={linkClassName} href={href}>
                {label}
              </Link>
            ))}
          </div>
          <MobileMenu links={links} focusClassName={focusClassName} />
        </nav>
      </div>
    </header>
  );
}
