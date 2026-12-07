"use client";

import { useEffect } from "react";

/** A short note for people who open DevTools, with step 1 of the hidden CTF. */
export function ConsoleGreeting({ hint, github }: { hint: string; github: string }) {
  useEffect(() => {
    const w = window as Window & { __bwGreeted?: boolean };
    if (w.__bwGreeted) return;
    w.__bwGreeted = true;
    console.log(
      "%cHi, you opened the console.",
      "font: 700 16px system-ui; padding: 4px 0;",
    );
    console.log(`I build backends, AI agents and systems software, then I try to break them.\nCode: ${github}`);
    console.log(`There's a 3-step CTF hidden on this site. Step 1: atob("${hint}")`);
  }, [hint, github]);
  return null;
}
