import { identity } from "@/content/site";
import { Container } from "./container";

export function SiteFooter() {
  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <Container className="flex flex-wrap justify-between gap-4">
        <span>{identity.name}. Built with Next.js, set in Anybody, Geologica and Doto.</span>
        <span>{identity.location}</span>
      </Container>
    </footer>
  );
}
