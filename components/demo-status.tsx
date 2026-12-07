"use client";

import { useEffect, useState } from "react";

type State = "checking" | "awake" | "waking" | "down";

/**
 * Pings a sleeping free-tier server when the project page opens. That
 * wakes it, so the demo is usually ready by the time you click. Shows
 * what actually happened instead of a red "offline" dot.
 */
export function DemoStatus({ url }: { url: string }) {
  const [state, setState] = useState<State>("checking");
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    const started = performance.now();
    const slow = setTimeout(() => setState((s) => (s === "checking" ? "waking" : s)), 2500);
    const ctrl = new AbortController();
    const giveUp = setTimeout(() => ctrl.abort(), 75_000);

    // no-cors: we can't read the reply, only whether one arrived.
    fetch(url, { mode: "no-cors", cache: "no-store", signal: ctrl.signal })
      .then(() => {
        setSeconds(Math.round((performance.now() - started) / 1000));
        setState("awake");
      })
      .catch(() => setState("down"))
      .finally(() => {
        clearTimeout(slow);
        clearTimeout(giveUp);
      });

    return () => {
      clearTimeout(slow);
      clearTimeout(giveUp);
      ctrl.abort();
    };
  }, [url]);

  const text = {
    checking: "Checking the demo server…",
    waking: "Waking the demo server. Free hosting sleeps when idle, so this takes about 20 s.",
    awake: seconds && seconds >= 3 ? `Demo server is awake (took ${seconds} s to wake).` : "Demo server is awake.",
    down: "The demo server didn't answer. The source on GitHub is the way to see it for now.",
  }[state];

  const dot = {
    checking: "bg-muted",
    waking: "bg-signal animate-pulse motion-reduce:animate-none",
    awake: "bg-[#2fb67c]",
    down: "bg-reject",
  }[state];

  return (
    <p className="flex w-full items-center gap-2 text-xs text-muted md:justify-end" role="status">
      <span className={`size-2 shrink-0 rounded-full ${dot}`} aria-hidden />
      {text}
    </p>
  );
}
