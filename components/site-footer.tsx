import { ctf, identity } from "@/content/site";
import { BrowserNote } from "./browser-note";
import { ConsoleGreeting } from "./console-greeting";
import { Container } from "./container";

export function SiteFooter() {
  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <Container className="grid gap-4">
        <div className="flex flex-wrap justify-between gap-4">
          <span>{identity.name}. Built with Next.js, set in Anybody, Geologica and Doto.</span>
          <span>{identity.location}</span>
        </div>
        <BrowserNote />
      </Container>
      <ConsoleGreeting hint={ctf.consoleHint} github={identity.links.github} />
    </footer>
  );
}
