"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";

/**
 * A live demo that loads only when asked, so the page stays fast and
 * the demo's server is woken by a real visitor, not by every page view.
 */
export function LiveEmbed({ src, poster, alt, note }: { src: string; poster?: string; alt: string; note?: string }) {
  const [on, setOn] = useState(false);

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-paper-sunk">
      {on ? (
        <iframe
          src={src}
          title={alt}
          className="absolute inset-0 size-full"
          sandbox="allow-scripts allow-same-origin"
          referrerPolicy="no-referrer"
        />
      ) : (
        <>
          {poster && <Image src={poster} alt={alt} fill sizes="(min-width: 1240px) 1160px, 100vw" className="object-cover object-top" />}
          <div className="absolute inset-0 grid place-items-center bg-paper/40">
            <div className="grid justify-items-center gap-2 text-center">
              <button
                type="button"
                onClick={() => setOn(true)}
                className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-ink px-6 font-medium text-paper"
              >
                <Play className="size-4" aria-hidden /> Run the live demo here
              </button>
              {note && <p className="max-w-xs rounded-lg bg-paper/80 px-3 py-1.5 text-xs text-muted">{note}</p>}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
