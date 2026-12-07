import Link from "next/link";
import { identity } from "@/content/site";
import { Container } from "./container";
import { ThemeToggle } from "./theme-toggle";

const nav = [
  { href: "/#now", label: "Now" },
  { href: "/#work", label: "Work" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <Container className="flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2">
        <Link href="/" className="flex items-center gap-2.5 no-underline">
          <span
            aria-hidden
            className="font-condensed grid size-8 place-items-center rounded-md bg-ink text-sm font-extrabold text-paper"
          >
            BW
          </span>
          <span className="font-condensed text-lg font-extrabold tracking-wide uppercase">{identity.name}</span>
        </Link>
        <div className="flex items-center gap-3 sm:gap-5">
          <nav aria-label="Main">
            <ul className="flex flex-wrap gap-x-5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-11 items-center no-underline hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
