"use client";

import { Moon, Sun } from "lucide-react";

/** Runs in <head> before first paint so a saved theme never flashes. */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

/**
 * Executable only in the server HTML; on the client it becomes inert
 * text/plain so React does not warn about rendering a script.
 */
export function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: themeScript }}
    />
  );
}

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between dark and light theme"
      title="Switch theme"
      className="grid size-11 cursor-pointer place-items-center rounded-full border border-line text-ink transition-colors hover:bg-paper-raised"
    >
      <Sun className="when-dark size-[18px]" aria-hidden />
      <Moon className="when-light size-[18px]" aria-hidden />
    </button>
  );
}
