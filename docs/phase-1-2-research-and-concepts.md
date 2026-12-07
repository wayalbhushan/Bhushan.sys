# Portfolio rebuild: Phase 1 research brief and Phase 2 concepts

Prepared 6 Dec 2026. Status: waiting for concept choice (STOP point 1).

---

## Phase 1. Research brief

### 1A. What I read and what I found

Sources: the current site (bhushan-sys.vercel.app), the local repo (`index.html`, `style.css`, `script.js`), the GitHub profile, the READMEs of all 8 featured repos and `korelex/aibom`, and the three live demos opened in a real browser.

**Current site.** Hero is "Hi, I'm _" with terminal stat lines, a draggable fake terminal, glassmorphism, neon green and cyan, a custom glow cursor, magnetic cards, Devicon/FontAwesome logos and a FormSubmit contact form. Almost every element is on the banned list. It also shows a phone number, two internships we are dropping (TCR Security, Cisco), a "10M+ Vector Embeddings" claim with no source, duplicated certificates and a project listed twice.

**Live demos (checked 6 Dec 2026):**

| Demo | Result |
|---|---|
| CursorWire | Works. Shows CONNECTING for about 15 to 20 s (Render cold start), then CONNECTED with peers. |
| SplitLedger | Front end loads, stays on "Loading..." for 15 s+ (Render backend cold start). Page title is still the Vite default "frontend". |
| SupportLens | Streamlit app is asleep. Visitor has to click "wake it up" and wait. |

So any live link from the portfolio will often look broken to a recruiter. This shapes Section 7 (see "Pushback" below).

**Differences between Section 4 and the repos (need your call, nothing invented):**

1. **Aegis DPI thread counts.** Section 4 and the old site say 1 reader, 4 load balancers, 16 workers. The repo README diagram shows 1 reader, 2 load balancers, 4 workers. Which is the real build?
2. **ASTRA accuracy.** Section 4: 94.27% on TUANDROMD and 99.1% on CICMalDroid. README: 94.27% on CICMalDroid 2020 (2,320 test samples). The dataset labels look swapped. README also says "5-Signal" but its weight table lists 4.
3. **SupportLens sample.** Section 4: 200-message gold set. README: the 77.5% vs 48.3% figures were measured on a 120-message random sample of that set. I would write "on 120 held-out messages from a 200-message hand-labeled set" if that is accurate.
4. **NexusDB 5.4x and 170 to 186 ops/s.** Not in the README (it has a `/benchmark` endpoint but no published results). BFV-PQC also uses "5.4x". Please confirm both are separate, real measurements. A senior engineer will look for the benchmark output.
5. **aibom.** README says "Python 3.9 or newer" (Section 4 says 3.9 to 3.14) and states no test count. The GitHub profile says 1,000+. Still `TODO(bhushan)`.
6. **Warden** README covers more than Section 4: it detects injection, SSRF and BOLA/IDOR in live traffic, has an OpenAPI active scanner, and falls back to SQLite when Postgres is down. Can I add these? It makes the IDOR origin story land much better.
7. **MeshPay** repo exists at the given URL (TODO can close). README lists 3 concurrency/tamper tests.

### 1A. Five things that make Bhushan different

1. **He writes the hard part himself.** HNSW by hand, PCAP parsing by hand, his own MCP server, WebSockets with no sync library. Most students wrap libraries.
2. **He publishes his failures.** SupportLens README states it misses 29.6% of escalations. CursorWire and SplitLedger list their own limits. ASTRA admits its feature proxy. That honesty is rare and is the best trust signal he has.
3. **He measures.** Labeled eval sets, baselines, cached reruns, test counts, before/after numbers (2,877 to 54 false positives).
4. **He attacks his own work.** VaultX audit found an IDOR and a 2FA bypass; that bug became Warden. CTF rank and CARTP back this up.
5. **He has shipped to real users.** aibom is public, released, Apache 2.0, at a company. Not a class project.

Refinement to your hint: point 2 is the sharpest. "Here is exactly where it breaks" is the voice the site should have.

### 1B. Survey of notable portfolios

Method note: Awwwards' portfolio listing (Nov to Dec 2026) gave names but no technique details, and Godly now redirects to a general design feed. The list below combines that with well-known engineer sites I know well. Descriptions come from my knowledge of each site and some may have been redesigned since.

| # | Site | Memorable idea | Technique |
|---|---|---|---|
| 1 | Bruno Simon | Drive a toy car through the portfolio | Three.js + physics engine |
| 2 | Brittany Chiang | Sticky left column, scrolling right list, cursor spotlight | Layout + CSS radial gradient |
| 3 | Lynn Fisher | Whole layout changes character as the window resizes; redesigned yearly | CSS craft, responsive as the joke |
| 4 | Josh W. Comeau | Explains things with live widgets you can poke | React, spring physics, sound |
| 5 | Bartosz Ciechanowski | Long explainers where every figure is interactive | Hand-written WebGL, sliders |
| 6 | Rauno Freiberg | Tiny, precise interaction experiments | Micro-interaction craft |
| 7 | Paco Coursey | Almost nothing on screen, perfect type, Cmd+K | Typography, restraint |
| 8 | Emil Kowalski | Proof via shipped open source components (Sonner, Vaul) | Animation craft, OSS as portfolio |
| 9 | Maxime Heckel | Shader articles with editable live code | WebGL, code playgrounds |
| 10 | Robin Noguier | Distorted image slider on drag | WebGL displacement |
| 11 | Dennis Snellenberg | Magnetic buttons, curtain page transitions | GSAP, smooth scroll |
| 12 | Aristide Benoist | Type-led WebGL transitions | WebGL + typography |
| 13 | Cyd Stumpel | Playful scroll-driven CSS that stays accessible | Scroll-driven animations |
| 14 | Lee Robinson | Plain text, instant load, speed is the statement | Minimal static site |
| 15 | Jhey Tompkins | CSS-only toys everywhere | Creative CSS |
| 16 | Henry Heffernan | 3D room with a working desktop OS on the monitor | Three.js (banned pattern for us) |
| 17 | Jesse Zhou | Baked 3D scene of a room you explore | Three.js baked lighting |
| 18 | Anthony Fu | Generative art background, dense real OSS list | Canvas art + volume of proof |
| 19 | Fabien Sanglard | Deep code reviews of game engines, plain HTML | Diagrams + writing |
| 20 | Julia Evans | Hand-drawn zines that explain systems (DNS, networking) | Illustration + clear teaching |
| 21 | Dan Luu | Almost no CSS, all substance and data | Content as design |
| 22 | One Shot (Sujan Khadgi, Awwwards 2026) | Playable portfolio | Game mechanics |

**What this says:** the designer sites win on motion craft. The engineer sites that people remember (4, 5, 9, 19, 20, 21) win because the page *demonstrates* understanding: you can poke the system and it behaves correctly. That is the lane for Bhushan.

**10 overused patterns to add to the banned list (Section 6):**

1. The Brittany Chiang clone: sticky left name column, right scroll list, mouse spotlight gradient.
2. Preloader with a 0 to 100 counter before the site appears.
3. Custom blob cursor plus magnetic buttons.
4. Giant name filling the hero width with a split-letter reveal.
5. Film grain or noise overlay on everything.
6. Bento grid of rounded tiles as the main layout.
7. Pinned horizontal-scroll project gallery.
8. Smooth scroll plus every block fading up 20px as it enters.
9. Infinite marquee ticker of skills or "Available for work".
10. Floating 3D blob, globe or Spline object as the hero visual.

Also: pulsing green "available" dot, dark background with a single lime/neon accent, WebGL image distortion on project hover.

**Techniques that fit a security, systems and backend engineer:**

1. **Faithful mini-simulations** (Ciechanowski style): run the real algorithm in the browser. SplitLedger settlement, FNV-1a flow pinning, HNSW search steps, CursorWire interpolation.
2. **Byte-level typography:** monospace hex that resolves into fields. Real structure (a TLS Client Hello), not random characters.
3. **Receipts:** every number links to its source (README line, test file, benchmark output). Senior engineers check claims; make checking one click.
4. **Report format:** finding, severity, evidence, fix, regression test. Mirrors how he works.
5. **Performance as a claim:** the site itself is tiny and fast, and says so with measured numbers in the footer.

### 1C. Audience

| Reader | Time | Needs to see first |
|---|---|---|
| Campus recruiter | 10 s | Name, role sought, Korelex AI internship, AIR 87, CARTP/CNSP, graduation year, resume button. All above the fold, as text not images. |
| Founder / eng manager | 1 to 3 min | Shipped work with real users (aibom), judgment (trade-offs, limits he admits), taste. One case study read end to end. |
| Senior engineer | 5+ min | The code. Clicks into a repo and checks a number. Looks at the hardest part and whether it is actually hard. Will forgive plain design, will not forgive an inflated claim. |

---

## Phase 2. Three concepts

All three share: plain direct copy, the proof strip under the hero, content from one `content/site.ts`, a calm reduced-motion version, no Lenis.

### Concept A. "Packet Inspector"

**Metaphor:** the site is his DPI engine; visitors are traffic, and scrolling inspects it.

- **First screen:** near-black page. Left: name, one line ("I build backends, AI agents and systems software, then I try to break them."), View work, Contact, then the proof strip. Right 45%: a narrow column of real-looking flow rows streaming upward (5-tuple, protocol, SNI, bytes), drawn in monospace. At 0 to 3 s: rows start streaming, one row is "pinned" and its hex resolves field by field into `SNI: bhushan.dev`. Text never moves.
- **Signature interaction:** hover (tap on mobile) any project and its summary first appears as hex bytes, then each field decodes in place, left to right, like Wireshark's packet details: `problem`, `built`, `hardest`, `numbers`. The bytes are the actual UTF-8 of the text, so view-source nerds can check it.
- **Scroll story:** each section is a "flow" being classified: Now (Korelex) is flagged `app: aibom`, featured projects are decoded flows, More builds are a dense flow table, Contact is the last packet: a FIN, with email and links.
- **Type:** Martian Mono (variable width axis, used for hex and labels) + Martian Grotesk for body. Free, OFL, not Inter.
- **Color:** `#0B0D0C` background, `#E8E6E1` text, `#8A8F8A` secondary, `#FFB000` amber for decoded fields and focus rings, `#FF5C39` only for "dropped/blocked" and security findings. No green.
- **Motion:** fast and mechanical, 120 to 200 ms, `steps()` or linear for decoding, `cubic-bezier(.2,.8,.2,1)` for layout. Body text, headings and nav never animate.
- **Projects:** large rows in a flow table; clicking opens the full case study page; Aegis DPI page has a working mini-pipeline (reader, balancers, workers) showing FNV-1a pinning.
- **Mobile:** the stream becomes a single horizontal strip under the hero (one row at a time). Decode triggers on scroll-into-view once, then stays decoded.
- **Risks:** reads as "hacker movie" if overdone; hex walls hurt readability. Prevention: hex appears for under 600 ms then gives way to readable text, never more than one decoding element on screen, warm off-black and amber instead of green.
- **Tech:** Canvas 2D in a worker (OffscreenCanvas) for the stream, CSS/JS for decode, GSAP ScrollTrigger lightly. No WebGL.

### Concept B. "Living System Diagram"

**Metaphor:** the site is one system design doc, drawn well, and the system is running.

- **First screen:** warm paper background with a faint engineering grid. Name and line top left. Below, an architecture diagram: Visitor → Warden (gateway) → services (SupportLens, ASTRA, NexusDB, Aegis DPI, CursorWire, aibom). Small request dots travel the edges; Warden's rate limiter visibly rejects one. At 0 to 3 s: boxes draw in (400 ms), first request travels (800 ms), labels are static.
- **Signature interaction:** click a service box and the page zooms into it (View Transition), the box grows into that project's case study, with its own internal diagram (e.g. ASTRA's 4 Docker services, Celery queue). Back zooms out.
- **Scroll story:** scroll moves the "camera" down the doc: the Korelex section is an external system with its own boundary box (aibom's three scan paths and privacy promises drawn as trust boundaries), then services one by one, then a "dependencies" section (skills, each edge points at the project that proves it), then Contact as the system's single public endpoint.
- **Type:** IBM Plex Sans (body), IBM Plex Sans Condensed (box labels), IBM Plex Mono (requests, numbers). Feels like a real RFC/design doc.
- **Color:** `#F4F2EC` paper, `#1A1C1F` ink, `#D9D5CA` grid and edges, `#0F62FE` request dots and links, `#DA1E28` rejected requests and findings only. Dark mode: `#121417` / `#E6E4DE`.
- **Motion:** calm and continuous; request dots at constant speed (linear), zooms at 450 ms ease-in-out. Text and boxes never wobble.
- **Projects:** each is a node; the case study page is a guided walk through its own diagram with the numbers attached to the edges they measure (e.g. "+3.5 ms" on Warden's Redis edge).
- **Mobile:** diagram becomes a vertical request trace (top to bottom), like a distributed tracing waterfall. Tap a span to open the case study.
- **Risks:** diagram overload, hard to read for a 10-second recruiter, zoom fights accessibility. Prevention: proof strip in plain text above the diagram, every node also a normal link in a list, zoom only on click, never on scroll.
- **Tech:** SVG for diagram, View Transitions API (Next.js supports it), Motion for UI, a small requestAnimationFrame loop for dots. No WebGL.

### Concept C. "Receipts" (my own)

**Metaphor:** the site is a carefully typeset engineering report where every claim has a footnote you can verify.

- **First screen:** light, editorial page, generous margins. Large serif line: "I build backends, AI agents and systems software, then I try to break them." Underneath, the proof strip in small caps. In the right margin, aligned with the text: small grey margin notes. At 0 to 3 s nothing flies in; the text is just there instantly (fastest LCP of the three). One thing moves: a marker highlight sweeps across "then I try to break them" and a margin note appears: `VaultX: found an IDOR in my own app → built Warden`.
- **Signature interaction:** every number on the site is underlined as a receipt. Hover or tap "77.5%" and the margin shows the evidence: the baseline it beat, the sample size, and a link to the exact file and line in the repo. Press `R` to toggle "receipts mode", which shows all of them at once like a marked-up paper. This is the screenshot.
- **Scroll story:** reads like a report. 1. Now: aibom written as a short case study with its privacy guarantees. 2. Featured work, each written as a finding: problem, what I built, hardest part, numbers, known limits (his honest limits are a feature here). Security projects use a findings format (severity, evidence, fix, test), borrowing from the Red Team Console seed. 3. Mini-simulations embedded like figures in a paper (SplitLedger settlement, Aegis flow pinning). 4. Skills as an index at the back: each term lists the page sections that prove it. 5. Contact as the colophon and signature.
- **Type:** Newsreader (serif, body and headlines, free variable font), Commit Mono (numbers, code, margin notes). Small caps for labels.
- **Color:** `#FBFAF7` paper, `#16161A` ink, `#6B6B73` margin notes, `#FFE38A` marker highlight (receipts), `#C8321E` severity and security findings only, `#1F4FD1` links. Dark mode: `#141413` / `#ECEAE4` with highlight `#5A4A12`.
- **Motion:** almost none, and that is the point. 180 ms fades for margin notes, one highlight sweep (600 ms, ease-out). Figures (simulations) animate only when the visitor presses play.
- **Projects:** featured projects are long-form chapters with figures; More builds is a dense, well-set table (name, one line, stack, repo), not cards.
- **Mobile:** margin notes become inline expandable footnotes under the paragraph (tap the underlined number). Receipts mode is a toggle in the sticky header.
- **Risks:** could feel too quiet or "just a blog" in the first 3 seconds. Prevention: the hero highlight and margin note, strong type scale, and the figures. It also depends on the facts being right, which is why the discrepancies above must be settled first.
- **Tech:** mostly CSS (anchor positioning with a JS fallback for notes), Motion for small UI, Canvas 2D only inside figures, lazy loaded. Smallest JS of the three.

### My recommendation

**C as the base, with A's decode as one figure.** C directly serves the reader who matters most (the senior engineer checking claims), it is the fastest and most accessible, and no portfolio template looks like it. Put Concept A's hex-decode on the Aegis DPI chapter and B's trace diagram on Warden, as figures. If you want more visual punch in the first 3 seconds, B is the strongest standalone choice.

---

## Tech stack (short answer to "best framework")

The default in your brief is right. Next.js App Router + TypeScript on Vercel: static pages for speed, ISR for GitHub activity, Vercel Cron for demo status, built-in OG image generation and View Transitions. Styling: Tailwind v4 with CSS-variable design tokens. Motion: Motion for UI; GSAP only if the chosen concept needs scroll choreography (A). No UI kit. I will finalise this in Phase 3.

## Pushback (things in the brief I would change)

1. **Skip Lenis.** None of the concepts need it, and native scroll is better for accessibility and iOS.
2. **Live demo status dots will mostly say "asleep".** Two of three demos run on free tiers with 15 to 60 s cold starts; a red dot next to a project reads as "broken". Options: show "cold start, about 30 s" honestly, keep the backends warm, or rely on in-site mini-simulations and show status only on the case study page. I suggest the last one.
3. **Fix SplitLedger's page title** ("frontend") and check it loads; a recruiter will click it.
4. **Hidden CTF** is good, but keep it to 3 steps and make sure it never looks like a real vulnerability to a scanner (no fake secrets that look like API keys).

## Open TODO(bhushan) so far

- Concept choice (or mix).
- Settle discrepancies 1 to 6 above.
- aibom exact test count.
- CursorWire link: confirmed working today (close TODO).
- MeshPay repo: confirmed exists (close TODO).
- Repo URLs: VulnSense-Pro, Nonce, SplitSettle (plus one line on what changed).
- Photo (optional), resume PDF, custom domain.
- Show CGPA or not.
