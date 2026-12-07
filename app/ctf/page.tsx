import type { Metadata } from "next";
import { Flag } from "lucide-react";
import { Container } from "@/components/container";

export const metadata: Metadata = {
  title: "Step 2 of 3",
  robots: { index: false, follow: false },
};

export default function CtfStep2() {
  return (
    <section className="py-20 md:py-28">
      <Container className="max-w-2xl">
        <p className="flex items-center gap-2 text-xs tracking-[0.12em] text-muted uppercase">
          <Flag className="size-4" aria-hidden /> Hidden CTF · step 2 of 3
        </p>
        <h1 className="font-condensed mt-3 text-5xl leading-none font-extrabold md:text-7xl">You decoded it.</h1>
        <p className="mt-6 text-lg leading-relaxed">
          Nothing else on this page is a clue. The way to step 3 came with this page, but not in the part your browser draws.
        </p>
        <p className="mt-4 text-sm text-muted">Hint: open DevTools, go to Network, reload, and look at the response for this page.</p>
      </Container>
    </section>
  );
}
