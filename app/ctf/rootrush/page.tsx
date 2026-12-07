import type { Metadata } from "next";
import { Flag, Mail } from "lucide-react";
import { Container } from "@/components/container";
import { ctf, identity } from "@/content/site";

export const metadata: Metadata = {
  title: "Step 3 of 3",
  robots: { index: false, follow: false },
};

export default function CtfStep3() {
  return (
    <section className="py-20 md:py-28">
      <Container className="max-w-2xl">
        <p className="flex items-center gap-2 text-xs tracking-[0.12em] text-muted uppercase">
          <Flag className="size-4" aria-hidden /> Hidden CTF · step 3 of 3
        </p>
        <h1 className="font-condensed mt-3 text-5xl leading-none font-extrabold md:text-7xl">You read the headers.</h1>
        <p className="mt-6 text-lg leading-relaxed">Last one. The flag is below, written in hex. Decode it.</p>
        <p className="mt-6 rounded-2xl border border-line bg-paper-sunk p-5 font-mono text-sm break-all">{ctf.flagHex}</p>
        <p className="mt-8 leading-relaxed text-muted">
          RootRush, the CTF I built and ran, had 300+ players. This one has fewer steps. If you got the flag, send it to me and say hi.
        </p>
        <a
          href={`mailto:${identity.email}?subject=Flag`}
          className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper no-underline"
        >
          <Mail className="size-4" aria-hidden /> Send the flag
        </a>
      </Container>
    </section>
  );
}
