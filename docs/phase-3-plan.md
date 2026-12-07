# Portfolio plan: "The System" (based on concept B)

Status: plan only, nothing built. Waiting for your OK and for project screenshots.

## The idea in one line

The home page is a live architecture diagram of everything I built. Each box is a real project. Click a box and it opens that project, with real screenshots and short clips of it running.

## What changes from the mockups

- **Keep:** B's system diagram (visitor → Warden gateway → services), the moving request dots, the one rejected request, click a box to open the project.
- **Drop:** the signal bench, the hex decoding, the "receipts" margin notes, the generic IBM Plex look.
- **Add:** real previews of each project (screenshots and short muted clips), and a different layout for each project so the site doesn't read as a grid of identical cards.

## Page order

1. **Hero.** Name, the one line ("I build backends, AI agents and systems software, then I try to break them."), View work, Contact. The live diagram fills the rest of the screen. Under it, a proof strip: Intern @ Korelex AI · AIR 87 CTF · CARTP · CNSP.
2. **Now: Korelex AI.** aibom as a short case study. The diagram shows it inside a dashed "Korelex AI" boundary, and its three ways to scan are drawn as three lanes.
3. **Featured work** (6 projects). Each project gets a different layout and a real preview (see the table below).
4. **More builds.** A compact list with small thumbnails: Lenny Growth Assistant, VaultX, FinTrack, SplitLedger, MeshPay, BFV-PQC, Identity Reconciliation and others.
5. **How I work.** The 4 points, each with a real example.
6. **Skills.** Click a skill and the diagram boxes that use it light up.
7. **Achievements.** CTF, Xploit, RootRush, CARTP, CNSP, Meta final round.
8. **Contact.** Email, GitHub, LinkedIn, resume.

Every project also gets its own page (`/work/warden` and so on). Clicking a box zooms into it, using the browser's View Transitions, so the box grows into the page.

## How each project looks different

| Project | What the preview shows | Where it comes from |
|---|---|---|
| Warden | Real gateway logs: requests passing, one blocked with 429, an MCP tool call and its structured reply | Your terminal output, styled |
| SupportLens | Real Streamlit screens: a message, its intent, the drafted reply, send or hand off | Screenshot / short clip of the live app |
| ASTRA | The risk score screen, SHAP explanation, certificate pivot graph | Screenshots from your local run |
| NexusDB | The Next.js console, plus the benchmark chart (HNSW vs KD-Tree vs brute force) | Screenshot + your benchmark output |
| Aegis DPI | The real report: packet counts, apps found, dropped flows | Your terminal output, styled |
| CursorWire | Embedded live: visitors move cursors together on the page | The live app (or a recorded clip if the server is asleep) |
| SplitLedger (More builds) | A small working settlement demo, plus a screenshot | Built in, plus a screenshot |

Projects without a UI (Warden, Aegis DPI, MeshPay) use real terminal output. I'll restyle it but won't edit the content, so it stays honest.

## Look and feel

- **Light, not dark.** Warm off-white page (#F2F0E9), near-black ink (#121412). It reads like a clean design doc, not a hacker theme.
- **One live colour:** orange (#FF5B1F), only for moving requests and the rejected one. Never for body text.
- **Each project page gets its own accent colour**, so the site feels varied as you move through it.
- **Fonts (not the usual ones):**
  - **Anybody** for headlines, a variable-width font.
  - **Geologica** for body text.
  - **Doto**, a dot-matrix font, for big numbers only (77.5%, 580K+).
- **Motion:**
  - Diagram lines draw in on load.
  - Requests travel the lines.
  - Clicking a box zooms into it.
  - That's all. Text never animates. A pause button and reduced-motion support stop everything.

## Phone version

The diagram becomes a single vertical line: Visitor → Warden → each service, one under another. Requests still travel down the line. Tap a box to open the project. Screenshots show full width.

## Live data

- **GitHub:** the latest commits under the diagram, refreshed every few hours, with a quiet fallback if GitHub is down.
- **Demo status:** shown only on a project's own page, checked on a schedule. Since SupportLens and SplitLedger sleep on free hosting, I'd say "may take 30 s to wake" rather than show a red dot.
- **Extras:** the hidden CTF, the DevTools console message and "your browser just told me this" stay, but small.

## Tech stack

- **Framework:** Next.js (App Router) + TypeScript, on Vercel.
- **Styling:** Tailwind CSS with colour and font tokens.
- **Diagram:** hand-made SVG, no 3D or WebGL.
- **Animation:** Motion for UI, View Transitions for the zoom.
- **Media:** next/image for screenshots. Clips as short WebM/MP4, loaded only when visible.
- **Content:** all text in one file, `content/site.ts`.

## Build steps (you review after each)

1. Setup, content file, fonts, colours, empty pages.
2. Hero with the live diagram (desktop and phone).
3. Project pages with previews (needs screenshots).
4. Korelex AI, more builds, how I work, skills, achievements, contact.
5. GitHub feed, demo status, small extras.
6. Phone, accessibility and reduced-motion pass.
7. Speed, SEO, share images, deploy.

## What I need from you

1. **Screenshots or short screen recordings** of ASTRA, NexusDB's console and SupportLens, plus terminal output from Warden, Aegis DPI and MeshPay. Phone recordings are fine; I'll crop them. I can capture CursorWire, SplitLedger and SupportLens from their live links myself.
2. **The open facts:**
   - Aegis DPI thread counts.
   - ASTRA dataset labels.
   - NexusDB benchmark numbers.
   - aibom test count.
   - Resume PDF.
   - Domain.
   - Whether to show your CGPA.
