"use client";

import Link from "next/link";
import { Globe, Package, Pause, Play, type LucideIcon } from "lucide-react";
import { createElement, useEffect, useRef, useState, type CSSProperties } from "react";
import { BigNumber } from "./big-number";
import { projectIcon } from "./icons";

export type DiagramNode = {
  id: string;
  name: string;
  label: string;
  metric?: string;
  accent: string;
  href: string;
};

type Props = {
  gateway: DiagramNode;
  /** In drawing order, top to bottom. The first one sits inside the Korelex AI boundary. */
  services: DiagramNode[];
  boundaryLabel: string;
  latency: string;
  caption: string;
};

/* Drawing coordinates. The SVG and the HTML boxes share this 1160 x 470 grid. */
const W = 1160;
const H = 470;
const VISITOR = { x: 30, y: 205, w: 120, h: 60 };
const GATEWAY = { x: 300, y: 191, w: 210, h: 88 };
const SERVICE_X = 790;
const SERVICE_W = 340;
const SERVICE_H = 52;
const ROWS = [52, 128, 204, 280, 356, 432];
const BOUNDARY = { x: 770, y: 12, w: 380, h: 80 };
const FIRST_W = 220; // aibom box is narrower so the boundary label fits beside it

const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const box = (x: number, y: number, w: number, h: number): CSSProperties => ({
  left: pct(x, W),
  top: pct(y, H),
  width: pct(w, W),
  height: pct(h, H),
});
const edge = (y: number) => `M${GATEWAY.x + GATEWAY.w},235 C640,235 650,${y} ${SERVICE_X},${y}`;
const accentFg = (accent: string) => `color-mix(in oklab, ${accent} var(--accent-mix), white)`;

function NodeIcon({ id, className, style }: { id: string; className?: string; style?: CSSProperties }) {
  const icon: LucideIcon = projectIcon[id] ?? Package;
  return createElement(icon, { className, style, "aria-hidden": true });
}

export function SystemDiagram({ gateway, services, boundaryLabel, latency, caption }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Respect reduced motion: start paused, and follow the setting if it changes.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (paused) svg.pauseAnimations();
    else svg.unpauseAnimations();
  }, [paused]);

  return (
    <figure className="mt-12" data-paused={paused}>
      {/* Desktop: the full diagram */}
      <div
        className="@container relative hidden aspect-[1160/470] overflow-hidden rounded-2xl border border-line bg-paper-sunk lg:block"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in oklab, var(--line) 80%, transparent) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      >
        <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden>
          <path id="e-visitor" d="M150,235 L300,235" pathLength={1} className="draw-line fill-none stroke-muted" strokeWidth={1.5} />
          {services.map((s, i) => {
            const on = active === s.id;
            return (
              <path
                key={s.id}
                id={`e-${s.id}`}
                d={edge(ROWS[i])}
                pathLength={1}
                className="draw-line fill-none transition-[stroke,stroke-width,opacity] duration-200"
                style={{
                  animationDelay: `${0.35 + i * 0.08}s`,
                  stroke: on ? accentFg(s.accent) : "var(--muted)",
                  strokeWidth: on ? 2.5 : 1.25,
                  opacity: active && !on ? 0.3 : 0.75,
                }}
              />
            );
          })}

          <rect
            x={BOUNDARY.x}
            y={BOUNDARY.y}
            width={BOUNDARY.w}
            height={BOUNDARY.h}
            rx={14}
            className="fill-none stroke-muted"
            strokeDasharray="6 5"
          />
          <text x={BOUNDARY.x + BOUNDARY.w - 14} y={BOUNDARY.y + 38} textAnchor="end" className="fill-ink font-sans text-[13px] font-medium">
            {boundaryLabel}
          </text>
          <text x={BOUNDARY.x + BOUNDARY.w - 14} y={BOUNDARY.y + 56} textAnchor="end" className="fill-muted font-sans text-[11px]">
            trust boundary
          </text>

          <text x={GATEWAY.x + GATEWAY.w + 14} y={212} className="fill-muted font-sans text-[11px]">
            +{latency}
          </text>

          {/* Requests: each dot stays hidden until its first run, so a paused diagram shows no stray dots. */}
          <g className="motion-reduce:hidden">
            <circle r={4.5} className="fill-signal" opacity={0}>
              <set attributeName="opacity" to="1" begin="1.2s" />
              <animateMotion dur="1.6s" begin="1.2s" repeatCount="indefinite">
                <mpath href="#e-visitor" />
              </animateMotion>
            </circle>
            {services.map((s, i) => {
              const begin = `${1.4 + ((i * 0.53) % 1.7)}s`;
              return (
                <circle key={s.id} r={4} className="fill-signal" opacity={0}>
                  <set attributeName="opacity" to="1" begin={begin} />
                  <animateMotion dur={`${2.2 + (i % 3) * 0.3}s`} begin={begin} repeatCount="indefinite">
                    <mpath href={`#e-${s.id}`} />
                  </animateMotion>
                </circle>
              );
            })}

            {/* One request in every few is over the limit: it stops at the gateway. */}
            <circle r={4.5} className="fill-reject" opacity={0}>
              <animateMotion dur="4s" begin="2s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.4;1" calcMode="linear">
                <mpath href="#e-visitor" />
              </animateMotion>
              <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.05;0.4;0.55;1" dur="4s" begin="2s" repeatCount="indefinite" />
            </circle>
            <text x={160} y={222} className="fill-reject font-sans text-[11px] font-medium" opacity={0}>
              429 · rate limited
              <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.38;0.42;0.7;1" dur="4s" begin="2s" repeatCount="indefinite" />
            </text>
          </g>
        </svg>

        {/* Visitor */}
        <div
          className="absolute flex items-center justify-center gap-[0.6cqw] rounded-xl border border-line bg-paper-raised text-[1.15cqw] text-muted"
          style={box(VISITOR.x, VISITOR.y, VISITOR.w, VISITOR.h)}
        >
          <Globe className="size-[1.5cqw]" aria-hidden />
          Visitor
        </div>

        {/* Gateway */}
        <Link
          href={gateway.href}
          aria-label={`${gateway.name}: ${gateway.label}`}
          onMouseEnter={() => setActive(gateway.id)}
          onMouseLeave={() => setActive(null)}
          onFocus={() => setActive(gateway.id)}
          onBlur={() => setActive(null)}
          className="absolute flex flex-col justify-center rounded-2xl border-2 bg-paper-raised px-[1.2cqw] no-underline transition-transform duration-200 hover:-translate-y-0.5"
          style={{ ...box(GATEWAY.x, GATEWAY.y, GATEWAY.w, GATEWAY.h), borderColor: accentFg(gateway.accent) }}
        >
          <span className="flex items-center gap-[0.7cqw]">
            <NodeIcon id={gateway.id} className="size-[1.9cqw]" style={{ color: accentFg(gateway.accent) }} />
            <span className="font-condensed text-[2cqw] leading-none font-extrabold">{gateway.name}</span>
          </span>
          <span className="mt-[0.5cqw] block text-[0.95cqw] leading-snug text-muted">{gateway.label}</span>
        </Link>

        {/* Services */}
        {services.map((s, i) => {
          const on = active === s.id;
          return (
            <Link
              key={s.id}
              href={s.href}
              aria-label={`${s.name}: ${s.label}`}
              onMouseEnter={() => setActive(s.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(s.id)}
              onBlur={() => setActive(null)}
              className="absolute flex items-center gap-[0.8cqw] rounded-xl border bg-paper-raised px-[0.9cqw] no-underline transition-[transform,border-color] duration-200 hover:-translate-x-0.5"
              style={{
                ...box(SERVICE_X, ROWS[i] - SERVICE_H / 2, i === 0 ? FIRST_W : SERVICE_W, SERVICE_H),
                borderColor: on ? accentFg(s.accent) : "var(--line)",
              }}
            >
              <span
                className="grid size-[2.7cqw] shrink-0 place-items-center rounded-lg"
                style={{ background: `color-mix(in oklab, ${s.accent} 18%, transparent)`, color: accentFg(s.accent) }}
              >
                <NodeIcon id={s.id} className="size-[1.5cqw]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="font-condensed block truncate text-[1.45cqw] leading-tight font-extrabold">{s.name}</span>
                <span className="block truncate text-[0.9cqw] leading-tight text-muted">{s.label}</span>
              </span>
              {s.metric && i !== 0 && <BigNumber value={s.metric} className="text-[1.7cqw]" />}
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="absolute bottom-3 left-3 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line bg-paper-raised px-4 text-sm text-muted hover:text-ink"
        >
          {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
          {paused ? "Play" : "Pause"}
        </button>
      </div>

      {/* Phone and tablet: one vertical line, visitor to gateway to each service */}
      <div className="relative rounded-2xl border border-line bg-paper-sunk p-4 lg:hidden">
        <div className="relative pl-9">
          <span aria-hidden className="absolute top-5 bottom-5 left-[15px] w-px bg-muted/50" />
          <span aria-hidden className="absolute top-5 bottom-5 left-[11px] w-[9px] motion-reduce:hidden">
            <span className="travel-down absolute left-0 size-[9px] rounded-full bg-signal" />
            <span className="travel-down absolute left-0 size-[9px] rounded-full bg-signal [animation-delay:1.1s]" />
            <span className="travel-down absolute left-0 size-[9px] rounded-full bg-signal [animation-delay:2.2s]" />
          </span>

          <ol className="grid gap-2">
            <li className="flex min-h-11 items-center gap-2 text-sm text-muted">
              <Globe className="size-4" aria-hidden /> Visitor
            </li>
            {[gateway, ...services].map((n, i) => {
              const isGateway = i === 0;
              const inBoundary = i === 1;
              return (
                <li key={n.id}>
                  {inBoundary && <p className="mt-1 mb-1 text-xs text-muted">{boundaryLabel} · trust boundary</p>}
                  <Link
                    href={n.href}
                    className={`flex min-h-14 items-center gap-3 rounded-xl border bg-paper-raised px-3 py-2 no-underline ${inBoundary ? "border-dashed" : ""}`}
                    style={{ borderColor: isGateway ? accentFg(n.accent) : undefined, ...(isGateway ? { borderWidth: 2 } : {}) }}
                  >
                    <span
                      className="grid size-9 shrink-0 place-items-center rounded-lg"
                      style={{ background: `color-mix(in oklab, ${n.accent} 18%, transparent)`, color: accentFg(n.accent) }}
                    >
                      <NodeIcon id={n.id} className="size-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="font-condensed block text-lg leading-tight font-extrabold">{n.name}</span>
                      <span className="block text-xs leading-snug text-muted">{n.label}</span>
                    </span>
                    {n.metric && !inBoundary && !isGateway && <BigNumber value={n.metric} className="text-xl" />}
                  </Link>
                  {isGateway && <p className="mt-1 text-xs text-muted">+{latency} per request</p>}
                </li>
              );
            })}
          </ol>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line bg-paper-raised px-4 text-sm text-muted motion-reduce:hidden"
        >
          {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
          {paused ? "Play" : "Pause"}
        </button>
      </div>

      <figcaption className="mt-3 text-sm text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
