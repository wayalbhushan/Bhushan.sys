/**
 * Single source of truth for every word, number and link on the site.
 * Components only read from here. To add a project, add an entry to
 * `featured` or `moreBuilds` below; nothing else needs to change.
 *
 * Rules: no invented facts. Anything unconfirmed carries a `todo` note
 * and is listed in `openTodos` at the bottom of this file.
 */

export type Link = { label: string; href: string };

export type PreviewKind =
  | "screenshot" // image of the real app
  | "clip" // short muted screen recording
  | "terminal" // real terminal output, restyled
  | "live" // embedded live demo
  | "interactive"; // in-site demo that runs the real algorithm

/** One lane of a "how it works" diagram. Every label must be a fact from this file. */
export type FlowLane = {
  title?: string;
  /** Several sources that merge into the first step (drawn as a fan-in). */
  inputs?: string[];
  steps: string[];
};

export type Preview = {
  kind: PreviewKind;
  /** Path under /public, or URL for `live`. Empty until provided. */
  src?: string;
  /** Still image shown before a live demo loads. Path under /public. */
  poster?: string;
  /** Real terminal output, pasted as-is. Never edited or invented. */
  lines?: string[];
  alt: string;
  todo?: string;
};

/** Page arrangement, so project pages don't all look the same. */
export type ProjectLayout = "split" | "wide" | "story";

export type Metric = {
  value: string;
  label: string;
  /** Where the number comes from, shown on the project page. */
  source?: string;
  todo?: string;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  /** Short label shown inside the diagram box. */
  nodeLabel: string;
  accent: string;
  repo: string;
  live?: string;
  liveNote?: string;
  /** Backend that sleeps on free hosting. The project page pings it so it wakes before you open the demo. */
  wakeUrl?: string;
  problem: string;
  built: string[];
  hardest: string;
  metrics: Metric[];
  stack: string[];
  /** Skills from `skills` that this project proves. */
  proves: string[];
  preview: Preview;
  /** "How it works", drawn from the facts above. */
  flow: FlowLane[];
  layout: ProjectLayout;
  todo?: string[];
};

export type CompactProject = {
  name: string;
  line: string;
  stack: string[];
  repo?: string;
  proves: string[];
  todo?: string;
};

export const identity = {
  name: "Bhushan Wayal",
  positioning:
    "I build backends, AI agents and systems software, then I try to break them.",
  location: "Bhopal, India. Open to working anywhere.",
  education: {
    degree: "B.Tech Computer Science",
    school: "IIIT Bhopal",
    from: "Aug 2023",
    to: "May 2027",
    /** Hidden until Bhushan approves showing it. */
    cgpa: { value: "7.82", show: false },
  },
  lookingFor:
    "SDE, backend and AI engineering roles. Internship or full-time.",
  email: "wayalbhushan7144@gmail.com",
  links: {
    github: "https://github.com/wayalbhushan",
    linkedin: "https://www.linkedin.com/in/bhushan-wayal-b71w44/",
  },
  resume: { href: "", todo: "TODO(bhushan): resume PDF" },
  photo: { src: "", todo: "TODO(bhushan): optional photo" },
  domain: { value: "", todo: "TODO(bhushan): custom domain" },
} as const;

export const proofStrip = [
  { value: "Intern @ Korelex AI", detail: "Oct 2026 to present" },
  { value: "AIR 87", detail: "National web exploitation CTF" },
  { value: "CARTP", detail: "Certified Red Team Professional for Azure" },
  { value: "CNSP", detail: "Certified Network Security Practitioner" },
] as const;

export const howIWork = [
  {
    title: "I write the hard part myself",
    body: "A hand-written HNSW index in NexusDB instead of a FAISS wrapper. Raw PCAP parsing in Aegis DPI instead of a capture library. My own MCP server in Warden.",
    examples: ["nexusdb", "aegis-dpi", "warden"],
  },
  {
    title: "I measure it",
    body: "Benchmarks, labeled evaluation sets and tests. Not \"it works on my machine\".",
    examples: ["supportlens", "nexusdb"],
  },
  {
    title: "I attack what I build",
    body: "I found an IDOR in my own VaultX app. That bug is what led me to build Warden, a security gateway.",
    examples: ["warden"],
  },
  {
    title: "I plan with AI, then build in phases",
    body: "Claude for planning, architecture and edge-case analysis. Google Antigravity as the coding agent that builds each planned phase.",
    examples: [],
  },
] as const;

export const experience = {
  korelex: {
    role: "Intern",
    company: "Korelex AI",
    where: "Remote",
    from: "Oct 2026",
    to: "Present",
    headline: "I led AI-BOM in KorelexOne, from research to a live release.",
    summary:
      "Customers see every AI model, AI package and MCP server in their code, with prioritised risks and ready-made fix prompts for AI coding assistants.",
    repo: "https://github.com/korelex/aibom",
    aibom: {
      line: "The company's open-source AI supply-chain scanner.",
      facts: [
        "Public on GitHub, Apache 2.0.",
        "Runs on Windows and Linux.",
        "Detects AI models in code, known vulnerabilities in AI packages, MCP configuration risks, leaked AI keys and unsafe model files.",
        "Outputs CycloneDX 1.6 AI-BOMs and SARIF results that show each finding on the exact line of a pull request.",
      ],
      python: {
        value: "Python 3.9 to 3.14",
        todo: "TODO(bhushan): README says 'Python 3.9 or newer'. Confirm wording.",
      },
      tests: {
        value: "1,000+ automated tests",
        todo: "TODO(bhushan): confirm exact test count",
      },
    },
    scanPaths: [
      {
        title: "On the developer's computer",
        promise: "A project key, plus a preview of exactly what will be sent.",
      },
      {
        title: "In GitHub Actions",
        promise: "Authenticated with GitHub OIDC tokens, so no stored secrets.",
      },
      {
        title: "Public repositories",
        promise:
          "Scanned in an isolated, network-less container whose copy is deleted afterwards.",
      },
    ],
    privacy: [
      "Only allow-listed facts are accepted. A result containing anything else (code, keys, unknown fields) is refused whole.",
      "Data is append-only, with row-level security between workspaces.",
    ],
    quality: [
      "Numbered, hash-verified releases.",
      "Every new test proven to fail without its fix.",
      "Real-world validation on open-source projects.",
      "Production testing with evidence reports.",
    ],
    knowledge:
      "Kept the scanner's knowledge base current from public model catalogues and OSV vulnerability data, and made rebuilds keep models that providers stop listing.",
    writing:
      "Rewrote user-facing messages in plain language so non-technical users know what happened and what to do.",
    metrics: [
      {
        value: "79%",
        label: "of the models named in code found, on a blind test of 5 open-source apps",
        source: "aibom README",
      },
      {
        value: "99%",
        label: "of what it reported was correct",
        source: "aibom README",
      },
      { value: "4,500+", label: "AI models in the knowledge base" },
      { value: "1,700+", label: "advisories in the knowledge base" },
    ] satisfies Metric[],
    stack: ["Python", "FastAPI", "PostgreSQL", "GitHub Actions", "OIDC", "SARIF", "CycloneDX"],
  },
  nitb: {
    role: "Information Security Intern",
    company: "National Institute of Technology Bhopal",
    where: "Bhopal",
    from: "Dec 2024",
    to: "Feb 2025",
    points: [
      "Wrote Python and Bash scripts to filter and analyse large Linux and Windows log files, which cut the team's manual triage time by 40%.",
      "Traced incidents to their root cause in raw logs, mapped findings to MITRE ATT&CK, and wrote up each fix for reuse.",
      "Taught operating systems and fault-tolerant design to 250+ students.",
    ],
  },
} as const;

export const featured: Project[] = [
  {
    slug: "warden",
    name: "Warden",
    tagline: "API gateway with a built-in MCP server",
    nodeLabel: "gateway · auth · rate limit · MCP",
    accent: "#FF5B1F",
    repo: "https://github.com/wayalbhushan/warden",
    problem:
      "Finding an IDOR in my own VaultX app is what led me to build Warden.",
    built: [
      "A Go gateway in front of backend services, handling routing, authentication and rate limiting for every request.",
      "A real MCP server with 3 structured tools. An AI agent can pull recent scans, the findings for one scan, or a summary of critical issues.",
      "Each tool returns a structured response, with a clear error when data is missing.",
    ],
    hardest:
      "Keeping rate limiting cheap. A Redis sliding window adds under 3.5 ms per request.",
    metrics: [
      { value: "<3.5 ms", label: "added per request by rate limiting" },
      { value: "3", label: "structured MCP tools" },
      { value: "7", label: "build phases, each tested on its own, failure cases included" },
    ],
    stack: ["Go", "PostgreSQL", "Redis", "MCP"],
    proves: ["Go", "PostgreSQL", "Redis", "MCP", "REST APIs"],
    preview: {
      kind: "terminal",
      alt: "Warden gateway logs showing requests, a rate-limited request and an MCP tool call",
      todo: "TODO(bhushan): real terminal output from a Warden run",
    },
    flow: [
      { title: "Every request", steps: ["Client", "Warden: routing, auth, rate limit", "Backend services"] },
      {
        title: "AI agent over MCP",
        steps: ["AI agent", "Warden MCP server", "Recent scans · Findings for one scan · Critical summary"],
      },
    ],
    layout: "split",
    todo: [
      "TODO(bhushan): README also covers injection, SSRF and BOLA detection and an OpenAPI scanner. Add?",
    ],
  },
  {
    slug: "supportlens",
    name: "SupportLens",
    tagline: "AI customer support agent, measured properly",
    nodeLabel: "8 intents · auto or hand off",
    accent: "#0F8B7A",
    repo: "https://github.com/wayalbhushan/SupportLens",
    live: "https://supportlens-4vzrcjh9bgbw8vjkyvmbtx.streamlit.app/",
    liveNote: "Hosted on Streamlit. May take 30 s to wake.",
    problem:
      "An AI support agent is only useful if you can show how often it is right.",
    built: [
      "Reads each incoming message, sorts it into one of 8 intents, drafts a reply from approved past replies, and decides whether to send it or hand it to a person.",
      "Built a gold-labeled evaluation set of 200 real support messages by hand, and used a calibrated LLM-as-judge.",
      "Cached model outputs so the full evaluation reruns in under 2 minutes with no new API calls.",
    ],
    hardest:
      "Measuring it honestly: a hand-labeled gold set and a judge calibrated before trusting it.",
    metrics: [
      {
        value: "77.5%",
        label: "intent accuracy, against 48.3% for a keyword baseline",
        source: "SupportLens README",
        todo: "TODO(bhushan): README measured this on a 120-message sample of the 200 set. Confirm wording.",
      },
      { value: "47", label: "pytest tests" },
      { value: "27", label: "design decisions documented with reasons" },
    ],
    stack: ["Python", "FastAPI", "Gemini", "Groq"],
    proves: ["Python", "FastAPI", "LLM evaluation", "LLM-as-judge", "Gemini", "Groq"],
    preview: {
      kind: "screenshot",
      src: "/work/supportlens.png",
      alt: "SupportLens live app: a test-set message sorted as an account or login problem, escalated to a person, with the drafted reply",
    },
    flow: [
      {
        steps: [
          "Incoming message",
          "Sorted into 1 of 8 intents",
          "Reply drafted from approved past replies",
          "Send it, or hand it to a person",
        ],
      },
    ],
    layout: "wide",
  },
  {
    slug: "astra",
    name: "ASTRA",
    tagline: "Android malware intelligence platform",
    nodeLabel: "risk 0 to 100 · SHAP",
    accent: "#C2253A",
    repo: "https://github.com/wayalbhushan/A.S.T.R.A",
    problem:
      "Single-file verdicts miss the bigger picture. I wanted to expose whole malware campaigns.",
    built: [
      "Scores Android apps from 0 to 100 for risk with a Flask API that combines a dual Random Forest ensemble, VirusTotal results, sandbox behaviour and the signing certificate, with SHAP explanations on every verdict.",
      "A Certificate Pivot Engine links apps signed by the same certificate. STIX 2.1 IOC export.",
      "Runs as 4 Docker Compose services, with Celery and Redis processing scans in the background, GitHub Actions CI, and Prometheus tracking throughput, queue depth and latency.",
    ],
    hardest:
      "Real fixes from testing: a trojan flagged by 28 of 67 VirusTotal engines had scored low until I added evidence floors.",
    metrics: [
      {
        value: "2,877 → 54",
        label: "false positives on one banking app, after a domain allowlist",
      },
      {
        value: "94.27%",
        label: "Random Forest accuracy",
        todo: "TODO(bhushan): brief says TUANDROMD, README says CICMalDroid 2020. Which dataset?",
      },
      {
        value: "99.1%",
        label: "Random Forest accuracy on the second dataset",
        todo: "TODO(bhushan): confirm dataset name for 99.1%",
      },
    ],
    stack: ["Python", "Flask", "Celery", "Redis", "PostgreSQL", "Docker", "scikit-learn", "SHAP"],
    proves: ["Python", "Flask", "Celery", "Redis", "PostgreSQL", "Docker", "Docker Compose", "GitHub Actions", "Prometheus", "scikit-learn", "SHAP", "malware analysis"],
    preview: {
      kind: "screenshot",
      alt: "ASTRA risk score view with SHAP explanation and certificate pivot",
      todo: "TODO(bhushan): screenshots from a local ASTRA run",
    },
    flow: [
      {
        inputs: ["Dual Random Forest ensemble", "VirusTotal results", "Sandbox behaviour", "Signing certificate"],
        steps: ["Risk score 0 to 100", "SHAP explanation on every verdict"],
      },
      { title: "Campaigns", steps: ["Certificate Pivot Engine", "Apps signed by the same certificate", "STIX 2.1 IOC export"] },
    ],
    layout: "story",
  },
  {
    slug: "nexusdb",
    name: "NexusDB",
    tagline: "Vector database written from scratch",
    nodeLabel: "C++17 · hand-written HNSW",
    accent: "#5B4BDB",
    repo: "https://github.com/wayalbhushan/NexusDB",
    problem: "I wanted to understand vector search, not wrap FAISS.",
    built: [
      "A C++17 vector database with a hand-written HNSW graph index, served through its own C++ HTTP API.",
      "SIMD (AVX) for distance math. Shared mutexes so many readers query while writes stay safe.",
      "A fully offline RAG pipeline through Ollama, with a Next.js console for observing it.",
    ],
    hardest:
      "Concurrency: many readers at once while writes stay safe, without giving up query speed.",
    metrics: [
      {
        value: "5.4x",
        label: "faster than brute force at scale, benchmarked with KD-Tree on the same data",
        todo: "TODO(bhushan): not in the README. Share the benchmark output.",
      },
      {
        value: "170 to 186",
        label: "operations per second under concurrent load",
        todo: "TODO(bhushan): share the load test output",
      },
    ],
    stack: ["C++17", "HNSW", "SIMD/AVX", "Ollama", "Next.js"],
    proves: ["C++17", "SIMD (AVX)", "multithreading", "cache-aware design", "RAG", "embeddings", "Ollama", "Next.js"],
    preview: {
      kind: "screenshot",
      alt: "NexusDB Next.js console and benchmark chart",
      todo: "TODO(bhushan): console screenshot and benchmark output",
    },
    flow: [
      { title: "Search", steps: ["Query vector", "Hand-written HNSW graph index", "SIMD (AVX) distance math", "Nearest results"] },
      { title: "Offline RAG", steps: ["Question", "NexusDB retrieval", "Ollama", "Answer, observed in the Next.js console"] },
    ],
    layout: "wide",
  },
  {
    slug: "aegis-dpi",
    name: "Aegis DPI",
    tagline: "Multithreaded deep packet inspection engine",
    nodeLabel: "raw PCAP · TLS SNI",
    accent: "#B7791F",
    repo: "https://github.com/wayalbhushan/aegis-dpi",
    problem:
      "Identify which application each connection belongs to, from raw network captures.",
    built: [
      "Parses every packet by hand from the PCAP file, with no capture library.",
      "Extracts the server name from TLS Client Hello packets and drops flows matching blocked applications.",
      "Pipeline: 1 reader, 4 load balancers, 16 workers.",
    ],
    hardest:
      "A connection must never split across threads. FNV-1a on the five-tuple pins it to one worker. Hot data is aligned to 64-byte cache lines to avoid false sharing; atomics and shared_mutex do the rest.",
    metrics: [
      { value: "580K+", label: "packets processed" },
      {
        value: "1 / 4 / 16",
        label: "reader, load balancers, workers",
        todo: "TODO(bhushan): README diagram shows 1 / 2 / 4. Which is current?",
      },
    ],
    stack: ["C++17", "multithreading", "networking", "CMake"],
    proves: ["C++17", "multithreading", "lock-free concurrency", "atomics", "cache-aware design", "TCP/IP", "TLS", "deep packet inspection"],
    preview: {
      kind: "terminal",
      alt: "Aegis DPI report: packet counts, applications found and dropped flows",
      todo: "TODO(bhushan): real terminal output from an Aegis DPI run",
    },
    flow: [
      {
        steps: [
          "Raw PCAP file",
          "Packets parsed by hand",
          "FNV-1a on the five-tuple pins each connection to one worker",
          "TLS Client Hello server name",
          "Allow, or drop blocked applications",
        ],
      },
    ],
    layout: "split",
  },
  {
    slug: "cursorwire",
    name: "CursorWire",
    tagline: "Real-time multiplayer cursors, no real-time library",
    nodeLabel: "raw WebSocket · 30/s",
    accent: "#1F6FD1",
    repo: "https://github.com/wayalbhushan/CursorWire",
    live: "https://cursor-wire.vercel.app/",
    liveNote: "Server on Render. Takes about 20 s to connect when asleep.",
    wakeUrl: "https://cursorwire.onrender.com/",
    problem:
      "Live cursors for everyone in a room, on the native WebSocket API alone.",
    built: [
      "Everyone in a room sees each other's cursors and emoji reactions move live.",
      "100 ms interpolation window, updates throttled to 30 per second, 10-second heartbeat.",
      "Retry with backoff up to 5 times, and sequence numbers to discard late packets.",
    ],
    hardest:
      "Smooth motion on an unreliable link: interpolation plus sequence numbers so cursors never jump backwards.",
    metrics: [
      { value: "30/s", label: "throttled updates" },
      { value: "100 ms", label: "interpolation window" },
      { value: "5", label: "reconnect attempts with backoff" },
    ],
    stack: ["React", "TypeScript", "WebSocket"],
    proves: ["React", "TypeScript", "WebSocket"],
    preview: {
      kind: "live",
      src: "https://cursor-wire.vercel.app/",
      poster: "/work/cursorwire.png",
      alt: "CursorWire running live: connected, three peers, another visitor's cursor on the shared canvas",
    },
    flow: [
      {
        steps: [
          "Cursor moves",
          "Throttled to 30 updates/s",
          "Native WebSocket",
          "Late packets dropped by sequence number",
          "100 ms interpolation on every screen",
        ],
      },
    ],
    layout: "wide",
  },
];

export const moreBuilds: CompactProject[] = [
  {
    name: "SplitLedger",
    line: "Group expenses settled in at most N-1 payments with a greedy max-heap. Exact decimals so splits add up to the cent; 9 tests on the settlement logic.",
    stack: ["Django REST Framework", "PostgreSQL", "React"],
    repo: "https://github.com/wayalbhushan/SplitLedger",
    proves: ["Django REST Framework", "PostgreSQL", "React", "Render", "Vercel"],
  },
  {
    name: "MeshPay",
    line: "Offline payments over a simulated device mesh. RSA-OAEP and AES-256-GCM; each packet claimed by an atomic compare-and-set on its SHA-256 hash, so a payment delivered by three devices at once settles exactly once.",
    stack: ["Java 17", "Spring Boot", "JPA"],
    repo: "https://github.com/wayalbhushan/MeshPay",
    proves: ["Java", "Spring Boot", "atomics"],
  },
  {
    name: "Lenny Growth Assistant",
    line: "RAG chat agent over podcast transcripts that cites the guest and episode behind every answer, and says plainly when the transcripts do not cover something.",
    stack: ["Python", "FastAPI", "Supabase", "pgvector", "Ollama"],
    repo: "https://github.com/wayalbhushan/lenny-growth-assistant",
    proves: ["Python", "FastAPI", "Supabase", "pgvector", "RAG", "embeddings", "Ollama", "Claude"],
  },
  {
    name: "VaultX",
    line: "Secrets manager with JWT refresh rotation, 2FA, AES-256 encryption at rest, rate limiting and an activity log. I audited it myself and fixed a 2FA bypass and an IDOR.",
    stack: ["React", "Node.js", "MongoDB"],
    repo: "https://github.com/wayalbhushan/vaultx",
    proves: ["React", "Node.js", "MongoDB", "VAPT"],
  },
  {
    name: "FinTrack",
    line: "Finance REST API with Spring Security multi-tenant isolation, JWT with token blacklisting, unit, integration and end-to-end tests, auto-run migrations and Docker.",
    stack: ["Java", "Spring Boot", "Docker"],
    repo: "https://github.com/wayalbhushan/FinTrack",
    proves: ["Java", "Spring Boot", "Docker"],
  },
  {
    name: "BFV-PQC",
    line: "Research under Dr. Saurabh Jain at IIIT Bhopal. Post-quantum batch authentication for IoT with BFV homomorphic encryption: verification from O(N) to O(1), about 2 ms stable decryption, 5.4x lower cost than Falcon.",
    stack: ["Python", "Pyfhel"],
    proves: ["Python"],
  },
  {
    name: "Identity Reconciliation",
    line: "Merges fragmented identity records with graph connected components and strict ACID transactions in Postgres to prevent race conditions.",
    stack: ["Node.js", "TypeScript", "PostgreSQL"],
    repo: "https://github.com/wayalbhushan/Identity-Reconciliation",
    proves: ["Node.js", "TypeScript", "PostgreSQL", "SQL"],
  },
  {
    name: "VulnSense-Pro",
    line: "Network IDS with a multithreaded terminal UI, Shannon-entropy DNS exfiltration detection and exposed JWT and AWS credential sniffing.",
    stack: ["Python"],
    proves: ["Python", "multithreading"],
    todo: "TODO(bhushan): repo URL",
  },
  {
    name: "Nonce",
    line: "React Native TOTP authenticator that keeps secrets in the OS Keychain and Keystore.",
    stack: ["React Native"],
    proves: ["React Native"],
    todo: "TODO(bhushan): repo URL",
  },
  {
    name: "SplitSettle",
    line: "A C# and .NET 8 port of SplitLedger.",
    stack: ["C#", ".NET 8"],
    proves: [],
    todo: "TODO(bhushan): repo URL and one line on what changed",
  },
];

export const achievements = [
  { title: "AIR 87", detail: "National rank in a web exploitation CTF. 25+ international CTFs." },
  {
    title: "Co-Coordinator, Xploit",
    detail: "IIIT Bhopal's cybersecurity club, 700+ members. Co-lead a 30-member team, ran 20+ events, and own the event platform from setup to live day for up to 700 users at once.",
  },
  { title: "RootRush", detail: "A CTF I built and ran, with 300+ participants." },
  { title: "Hiring CTFs", detail: "Cleared the hiring CTFs of FamPay and CodeAnt AI." },
  { title: "Meta", detail: "Reached the final round of the Meta Security Engineering Internship." },
  { title: "CARTP", detail: "Certified Red Team Professional for Azure, Altered Security, Sept 2026." },
  { title: "CNSP", detail: "Certified Network Security Practitioner, The SecOps Group." },
] as const;

export const skills: Record<string, string[]> = {
  Languages: ["C++17", "Go", "Python", "Java", "TypeScript", "JavaScript", "SQL", "Bash"],
  Backend: ["FastAPI", "Django REST Framework", "Flask", "Spring Boot", "Node.js", "Express", "REST APIs", "Celery"],
  Frontend: ["React", "Next.js", "TypeScript", "WebSocket", "React Native"],
  Data: ["PostgreSQL", "pgvector", "Supabase", "MongoDB", "Redis"],
  AI: ["RAG", "MCP", "embeddings", "LLM evaluation", "LLM-as-judge", "Ollama", "Gemini", "Groq", "Claude", "scikit-learn", "SHAP"],
  Systems: ["multithreading", "lock-free concurrency", "atomics", "SIMD (AVX)", "cache-aware design", "TCP/IP", "TLS", "Linux"],
  DevOps: ["Docker", "Docker Compose", "GitHub Actions", "Prometheus", "Vercel", "Render"],
  Security: ["Burp Suite", "Metasploit", "Nmap", "Postman", "sqlmap", "VAPT", "malware analysis", "MITRE ATT&CK", "deep packet inspection", "SARIF", "CycloneDX"],
};

/**
 * The hero diagram: a visitor, Warden as the gateway, and the other
 * projects behind it. aibom sits inside the Korelex AI boundary because
 * it is company work, not a personal project.
 */
export const diagram = {
  gateway: "warden",
  boundaryLabel: "Korelex AI",
  korelexNode: {
    id: "aibom",
    name: "aibom",
    label: "AI supply-chain scanner",
    accent: "#7A8699",
    href: "/#now",
  },
  /** Featured projects drawn behind the gateway, top to bottom after aibom. */
  services: ["supportlens", "astra", "nexusdb", "aegis-dpi", "cursorwire"],
  caption: "My projects drawn as one system. Each box opens the project.",
} as const;

/**
 * The hidden CTF: 3 short steps. Nothing here looks like a real secret
 * (no key-shaped strings), so scanners won't flag it.
 */
export const ctf = {
  /** Printed in the browser console. Decodes to "/ctf". */
  consoleHint: "L2N0Zg==",
  step2Header: { key: "x-next-step", value: "/ctf/rootrush" },
  /** Hex of the final flag, shown on step 3 for the visitor to decode. */
  flagHex: "42577b796f755f726561645f7468655f686561646572737d",
} as const;

/** Every TODO left on the site, so nothing ships unnoticed. */
export const openTodos = [
  "Resume PDF",
  "Custom domain",
  "Optional photo",
  "Show CGPA 7.82 or not (hidden by default)",
  "aibom exact test count and Python version wording",
  "SupportLens: 120-message sample wording",
  "ASTRA: dataset labels for 94.27% and 99.1%",
  "NexusDB: benchmark output for 5.4x and 170 to 186 ops/s",
  "Aegis DPI: 1/4/16 vs README 1/2/4",
  "Warden: add injection, SSRF, BOLA detection from README?",
  "Repo URLs: VulnSense-Pro, Nonce, SplitSettle (plus what changed)",
  "Project previews: ASTRA and NexusDB screenshots, Warden and Aegis DPI terminal output",
] as const;

export const getProject = (slug: string) => featured.find((p) => p.slug === slug);
