"use client";

import { Eye } from "lucide-react";
import { useEffect, useState } from "react";

function describe(): string {
  const ua = navigator.userAgent;
  const browser = /Edg\//.test(ua)
    ? "Edge"
    : /OPR\//.test(ua)
      ? "Opera"
      : /Firefox\//.test(ua)
        ? "Firefox"
        : /Chrome\//.test(ua)
          ? "Chrome"
          : /Safari\//.test(ua)
            ? "Safari"
            : "a browser";
  const os = /Android/.test(ua)
    ? "Android"
    : /iPhone|iPad/.test(ua)
      ? "iOS"
      : /Windows/.test(ua)
        ? "Windows"
        : /Mac OS X/.test(ua)
          ? "macOS"
          : /Linux/.test(ua)
            ? "Linux"
            : "an unknown OS";
  const parts = [
    `${browser} on ${os}`,
    `a ${screen.width}×${screen.height} screen`,
    `${matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"} mode`,
    `time zone ${Intl.DateTimeFormat().resolvedOptions().timeZone}`,
  ];
  if (navigator.hardwareConcurrency) parts.push(`${navigator.hardwareConcurrency} CPU cores`);
  return parts.join(", ");
}

/** Shows what any site can read about you without asking. Computed in your browser and never sent. */
export function BrowserNote() {
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    // Read after mount: these values only exist in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setText(describe());
  }, []);
  if (!text) return null;
  return (
    <p className="flex items-start gap-2 text-xs leading-relaxed text-muted">
      <Eye className="mt-0.5 size-3.5 shrink-0" aria-hidden />
      <span>
        Your browser just told me: {text}. It tells every site this without asking. This site doesn&apos;t store or send it anywhere.
      </span>
    </p>
  );
}
