import type { CaseStudy } from "./types";

export const workEn: CaseStudy[] = [
  {
    slug: "enterprise-crm-modernization",
    index: "001",
    name: "Enterprise CRM Modernization",
    tagline:
      "Legacy WinForms + stored procedures → .NET Web API + React, for a large US logistics company",
    stamps: ["PRODUCTION", "NDA", "CLIENT"],
    stack: [".NET", "C#", "React", "SQL Server", "LINQ", "Azure DevOps", "LaunchDarkly"],
    period: "2024 — present",
    keyMetric: "timeouts → sub-second",
    situation:
      "A US logistics company runs its customer operations on a decades-old WinForms application backed by hundreds of undocumented stored procedures. The business logic exists only in production behavior: no specs, no original authors. The mandate: rebuild it as a modern .NET Web API + React platform without regressing a single workflow the business depends on.",
    evidence: [
      {
        metric: "6+ quarterly releases",
        caption:
          "sustained delivery cadence with end-to-end ownership: SQL design, API, React UI, release support",
      },
      {
        metric: "user-visible timeouts",
        caption:
          "critical customer screens timed out on large datasets before query and endpoint optimization",
      },
      {
        metric: "fragmented service layer",
        caption:
          "redundant auth layers and base64-encoded payloads accumulated across years of patchwork services",
      },
    ],
    visuals: [
      {
        src: "/exhibits/crm-redacted",
        title: "~/crm — production screens",
        caption:
          "Client screens withheld under NDA. The work shows in the numbers; the screenshots stay home.",
        width: 2880,
        height: 1800,
        redacted: true,
      },
    ],
    diagnosis:
      "The risk was never the new stack: it was silent behavioral drift. Legacy stored procedures encoded business rules nobody could enumerate. Every migrated module needed its legacy behavior reverse-engineered, characterized, and proven equivalent before the WinForms version could be retired.",
    intervention: [
      "Reverse-engineered undocumented stored-procedure behavior and rebuilt customer-management modules (approval workflows, classification, billing and payment surfaces) as .NET APIs + React, at feature parity.",
      "Led the stored-procedure-to-LINQ migration and consolidated fragmented services into a single experience API, removing redundant auth layers and base64 overhead.",
      "Optimized production SQL and endpoints: critical screens went from user-visible timeouts to sub-second responses; resolved recurring cold-start and pagination failures on large datasets.",
      "Served as release support lead across quarterly releases: production issue queue, hotfix cherry-picks onto release branches, change-approval coordination.",
      "Built custom MCP servers (Python + Playwright) that extract ITSM tickets and generate change-management artifacts, cutting hours of release paperwork per cycle.",
      "Defined a 6-phase forensic investigation methodology (data-first, refutation-required) now used to diagnose and document production incidents.",
    ],
    outcome: [
      { metric: "< 1s", caption: "response time on previously timing-out critical screens" },
      { metric: "0 regressions", caption: "legacy workflows replaced at parity across releases" },
      { metric: "hours/release", caption: "saved by MCP-automated change-management paperwork" },
      { metric: "stable defect ratio", caption: "across releases under mandatory AI-assisted + peer review" },
    ],
    annotation:
      "Client and internal identifiers withheld under NDA. Scope and outcomes as published in my CV.",
  },
  {
    slug: "el-carril",
    index: "002",
    name: "el-carril",
    tagline:
      "Real-money betting platform for Mexican parejeras horse racing — wallet, ledger, live events",
    stamps: ["PRODUCTION", "PERSONAL"],
    stack: ["NestJS", "Prisma", "PostgreSQL", "Redis", "React", "k6"],
    period: "2025 — present",
    url: "https://elcarrilmx.com",
    keyMetric: "double-entry ledger, 0 invariant violations",
    situation:
      "Parejeras (match-race) betting in Mexico runs on cash, paper notebooks, and trust. I designed and built a platform that moves real money between real people: deposits, bet matching, settlement, withdrawals. In a system like this a rounding error is not a bug, it is someone's money.",
    evidence: [
      {
        metric: "floats are forbidden",
        caption:
          "every monetary value is Decimal/NUMERIC end-to-end; serialization boundaries audited for precision loss",
      },
      {
        metric: "one write path",
        caption:
          "a single LedgerService owns every balance mutation; no other code path can touch money",
      },
      {
        metric: "spike: 200 VUs",
        caption:
          "k6 load tests against production-shaped data found the CPU ceiling at password hashing (argon2), not the ledger",
      },
    ],
    visuals: [
      {
        src: "/exhibits/el-carril-home.webp",
        title: "elcarrilmx.com — today's card, open book",
        caption:
          "The live racing card: peer-to-peer stakes, no house counterparty — every posted bet comes from another bettor.",
        width: 2880,
        height: 1800,
      },
      {
        src: "/exhibits/el-carril-mobile.webp",
        title: "elcarrilmx.com — mobile",
        caption: "Same book, ranch-friendly: most bettors follow the races from a phone.",
        width: 780,
        height: 1688,
      },
    ],
    diagnosis:
      "Financial integrity cannot be a code-review convention; it has to be structural. The design makes incorrect money handling unrepresentable: append-only ledger, idempotency keys on every mutation, serializable isolation on settlement, and balance snapshots that are recomputable from the ledger at any time.",
    intervention: [
      "Double-entry, append-only ledger on PostgreSQL with serializable transactions for settlement and idempotency keys for every money mutation.",
      "Admin cannot grant balance by design: the only money entry point is a deposit with a verified receipt — an invariant, not a policy.",
      "Audit log scoped to what matters (money movements, race results, identity changes) and partitioned by month with cold-storage archival, after costing the naive log-everything approach.",
      "Load-tested with k6 against a production-shaped dataset using a backup → prepare → throttle-off → test → restore runbook; established a capacity ceiling (~100 sustained VUs on current infra) and the upgrade path beyond it.",
      "Redis for session and hot-path caching; rate limiting on auth and money endpoints.",
    ],
    outcome: [
      { metric: "100% reconcilable", caption: "balances recomputable from the ledger at any point in time" },
      { metric: "~100 VUs", caption: "sustained load on minimal infra, with a measured (not guessed) ceiling" },
      { metric: "argon2", caption: "identified as the true CPU bottleneck via load forensics, not assumption" },
    ],
    annotation:
      "The most valuable line of code in this project is the one that makes admin balance grants impossible.",
  },
  {
    slug: "viridental",
    index: "003",
    name: "Viridental",
    tagline:
      "Clinical management system for a dental practice — odontogram, periodontics, patient records",
    stamps: ["LIVE", "CLIENT"],
    stack: ["NestJS", "Prisma", "PostgreSQL", "React", "PWA"],
    period: "2025 — present",
    keyMetric: "AAP/EFP 2018 classification, digitized",
    situation:
      "A dental practice (Dra. Viridiana Ochoa) ran clinical records on paper: odontograms drawn by hand, periodontal staging looked up in printed tables, patient history in folders. The goal was a system a dentist actually uses chairside, not generic practice-management software.",
    evidence: [
      {
        metric: "AAP/EFP 2018",
        caption:
          "official periodontitis staging/grading and gingivitis classification tables, encoded as the domain model",
      },
      {
        metric: "chairside = tablet",
        caption: "PWA installed on the clinic tablet; offline-tolerant, touch-first interactions",
      },
    ],
    visuals: [
      {
        src: "/exhibits/viridental-dashboard.webp",
        title: "viridental — today, chairside",
        caption:
          "The doctor's day on one screen: today's agenda, collected vs. outstanding, and receivables past 30 days.",
        width: 2880,
        height: 1800,
      },
      {
        src: "/exhibits/viridental-perio.webp",
        title: "viridental — periodontal chart",
        caption:
          "Per-site capture with auto-advance following the real probing path; AAP/EFP stage and grade derived from findings, then signed.",
        width: 2880,
        height: 1800,
      },
      {
        src: "/exhibits/viridental-odonto.webp",
        title: "viridental — odontogram",
        caption:
          "Conditions and treatments recorded directly on teeth, with the clinical legend and a per-surface treatment plan.",
        width: 2880,
        height: 1800,
      },
    ],
    diagnosis:
      "Clinical software fails when it digitizes forms instead of clinical reasoning. The periodontal classification is a decision procedure (bone loss, tooth loss, complexity factors → stage; progression rate, risk factors → grade), so the system should compute it from findings, not ask the dentist to fill in a dropdown.",
    intervention: [
      "Interactive odontogram as the primary navigation surface: conditions and treatments are recorded directly on teeth.",
      "Periodontal module that derives stage and grade from recorded clinical findings, following the official AAP/EFP 2018 tables the doctor already used on paper.",
      "Patient timeline unifying treatments, payments and clinical notes; NestJS + Prisma + PostgreSQL backend with role-based access.",
      "Built as a PWA so the clinic tablet runs it like a native app, with no app-store friction.",
    ],
    outcome: [
      { metric: "paper → 0", caption: "clinical records fully digital for new patients" },
      { metric: "computed staging", caption: "periodontal classification derived from findings, not transcribed" },
    ],
  },
  {
    slug: "mikeas-movement",
    index: "004",
    name: "MIKEAS Movement",
    tagline: "D2C ecommerce for a Mexican lifestyle apparel brand — storefront, checkout, admin",
    stamps: ["PRODUCTION", "CLIENT"],
    stack: ["Next.js 15", "TypeScript", "PostgreSQL", "Playwright", "Vitest"],
    period: "2025 — present",
    url: "https://www.mikeasmovement.com",
    keyMetric: "E2E on 3 devices before every release",
    situation:
      "A Mexican apparel brand selling direct-to-consumer needed a storefront and back office built from zero: catalog, cart, checkout, order management, analytics. Most of its traffic is mobile, so mobile is the design target, not an afterthought.",
    evidence: [
      {
        metric: "mobile-first, enforced",
        caption: "storefront and admin are designed at phone width first, from the first mock onward",
      },
      {
        metric: "cookies/CORS/touch",
        caption:
          "the bug classes that unit tests cannot catch — the reason every module ships with cross-device E2E",
      },
    ],
    visuals: [
      {
        src: "/exhibits/mikeas-home.webp",
        title: "mikeasmovement.com — storefront",
        caption: "The storefront carries the brand: minimalist apparel, minimalist canvas.",
        width: 2880,
        height: 1800,
      },
      {
        src: "/exhibits/mikeas-mobile.webp",
        title: "mikeasmovement.com — mobile",
        caption:
          "The viewport that actually sells: designed at phone width first, where most of the traffic lives.",
        width: 780,
        height: 1688,
      },
    ],
    diagnosis:
      "Ecommerce quality is an integration property: a checkout that passes unit tests can still lose carts to a cookie misconfiguration on iOS Safari. The discipline that matters is full-flow testing on the devices customers actually use, run before anything reaches production.",
    intervention: [
      "Next.js 15 full-stack build: storefront, cart and checkout flows, and an admin dashboard with shadcn charts for sales analytics.",
      "Test pyramid per module: Vitest integration suites plus Playwright E2E covering the golden path and edge cases on desktop, iPad and iPhone viewports.",
      "Release gate: E2E suite runs against the local API + database before any push, because a push deploys to production.",
      "Admin and storefront share a design system; responsive behavior is reviewed at every breakpoint as part of the definition of done.",
    ],
    outcome: [
      { metric: "3 devices", caption: "desktop, iPad, iPhone — every module E2E-tested before release" },
      { metric: "push = prod", caption: "trunk deploys safely because the release gate is non-negotiable" },
    ],
  },
  {
    slug: "be-all",
    index: "005",
    name: "Be All",
    tagline:
      "Hybrid learning + commerce platform — courses, webinars, physical and digital products, one checkout",
    stamps: ["PRODUCTION", "CLIENT"],
    stack: ["Next.js 14", "MySQL", "Prisma", "Stripe", "Clerk", "Claude API"],
    period: "2024 — present",
    url: "https://www.beallfam.com",
    keyMetric: "31 models · 84 API routes",
    situation:
      "A Spanish-language education business needed to sell what most platforms force you to split across three tools: video courses, live webinars, and physical and digital products — plus handle Mexican-market payments, refunds and shipping. The usual answer is an LMS glued to a store glued to an events tool, with three checkouts and three admin panels. The brief was one platform, one checkout, one back office.",
    evidence: [
      {
        metric: "31 Prisma models",
        caption:
          "courses with chapters and progress, webinars with capacity and early-bird pricing, products with inventory, unified orders",
      },
      {
        metric: "84 API routes",
        caption:
          "covering 16+ feature domains: checkout, refunds, coupons, analytics, shipping, notifications, admin",
      },
      {
        metric: "three purchase lifecycles",
        caption:
          "a course, a webinar seat and a t-shirt sell, refund and account differently — but the business needs one ledger of orders",
      },
    ],
    visuals: [
      {
        src: "/exhibits/be-all-home.webp",
        title: "beallfam.com — landing",
        caption:
          "One storefront for three verticals: courses, webinars and products behind a single checkout.",
        width: 2880,
        height: 1800,
      },
      {
        src: "/exhibits/be-all-mobile.webp",
        title: "beallfam.com — mobile",
        caption: "The same catalog on the device where the audience actually enrolls.",
        width: 780,
        height: 1688,
      },
    ],
    diagnosis:
      "Hybrid commerce fails when each vertical grows its own purchase pipeline: refunds and reporting fragment until nobody can answer 'how much did we sell this month'. The architecture had to share an order, refund and coupon core across verticals while letting each keep its domain logic — progress tracking for courses, capacity for webinars, inventory for physical goods.",
    intervention: [
      "Unified order system over Stripe Checkout with webhook-driven fulfillment: courses unlock, digital products deliver, physical orders enter shipping — all from one payment event.",
      "Refund engine with a real state machine (pending → review → approved → processing → completed), a configurable auto-approval policy service, per-state audit log, and webinar seat release on refund.",
      "Coupon system supporting percentage, fixed-amount and free-shipping discounts with per-user limits, category targeting and a full usage audit trail (original price, final price, IP).",
      "LMS core: chaptered video courses with per-user progress; webinars with early-bird windows, attendee caps and reschedule notifications; product reviews with approval workflow.",
      "AI analytics consultant: a Claude-powered dashboard that reads 30-day revenue, refund and category metrics and answers questions about them, with Excel and PDF report export.",
      "Transactional email flows for every purchase type, plus admin dashboards for orders, refunds and team management.",
    ],
    outcome: [
      { metric: "1 checkout", caption: "for three product verticals with different fulfillment and refund rules" },
      { metric: "auto-resolved refunds", caption: "policy engine approves routine cases; humans only see the exceptions" },
      { metric: "in production", caption: "live at beallfam.com serving a Spanish-speaking market" },
    ],
  },
  {
    slug: "iw-orchestrator",
    index: "006",
    name: "iw-orchestrator",
    tagline:
      "A local orchestrator that makes AI agents prove their work: Claude develops, the host runs the tests, Codex audits, a hash-chained journal decides",
    stamps: ["BETA", "PERSONAL"],
    stack: ["Node.js 24", "Claude Code", "Codex CLI", "Git", "Docker", "vanilla JS"],
    period: "2026 — present",
    keyMetric: "8/8 tasks closed, zero interventions",
    situation:
      "AI coding agents write code fast, but an agent's report of what it did is not evidence. I wanted agents to work through the real backlog of one of my private .NET + web applications overnight, unattended, and to wake up to work I could trust, on a machine where nothing had happened that nobody could account for. That takes an orchestrator that never takes an agent's word for anything: not that the tests passed, not that a task is done, not that a process is safe to kill.",
    evidence: [
      {
        metric: "self-report ≠ evidence",
        caption:
          "the auditor gets the commit and the sha256-hashed test evidence, never the developer agent's summary of its own work",
      },
      {
        metric: "crashes mid-task",
        caption:
          "reboots, dead coordinators and tests that launch but never report: each one leaves an outcome nobody can prove",
      },
      {
        metric: "shared process space",
        caption:
          "agents, Docker and test containers run beside other sessions on the same machine; a process name or a PID does not prove who owns it",
      },
    ],
    visuals: [
      {
        src: "/exhibits/iw-office-audit.webp",
        title: "iw panel — night run, task in audit",
        caption:
          "The panel at night: the developer has delivered, the host's test recipe passed, the auditor's desk is lit. Every label is read from the journal; the panel keeps no state of its own.",
        width: 1296,
        height: 774,
      },
      {
        src: "/exhibits/iw-office-needs-you.webp",
        title: "iw panel — needs you",
        caption:
          "A test run was launched and its result never got recorded. The engine does not guess or retry: it parks the task and calls the one person allowed to decide.",
        width: 1296,
        height: 840,
      },
    ],
    diagnosis:
      "The hard part of autonomy is not generating code; it is knowing what actually happened. An orchestrator that guesses (retrying on doubt, killing a process by name, trusting 'done') eventually corrupts the work or destroys something that was not its own. So the design has one rule: the only authority is an append-only, sha256-chained journal, verified before every decision. Anything the journal cannot prove is unknown, and unknown means stop and ask a human, never retry.",
    intervention: [
      "Per-task pipeline: Claude develops on a branch → the host runs fixed test recipes and records the evidence with sha256 → Codex audits read-only from the commit and that evidence → the task closes only on APPROVED plus host checks; CHANGES_REQUIRED sends it back to development.",
      "Append-only journal with fsync and a sha256 chain, verified before every decision. A pure core admits only legal state transitions, writes exactly one terminal event per operation, and parks any task whose outcome is unknown as BLOCKED instead of retrying it.",
      "Process ownership by proof: every launch is reserved in the journal before it spawns; a process counts as ours only if its parent is ours and it was born inside the launch window. Everything else is left alone: pause reports PAUSED only when all of it is confirmed, otherwise PAUSING_INCOMPLETE with the list.",
      "Authority stays human: only I authorize a run and only I declare anything ready; the engine's agents cannot push. It runs on subscriptions only, so when quota runs out the engine waits inside its window or stops; it never falls back to a paid API.",
      "Machine handoff between desktop and laptop: a relay tool certifies departure and arrival against exact commit SHAs and the journal tip, so two machines can never fork the same journal. Proven with a full round trip.",
      "A local panel, an 'animated office' with a desk per role, that only renders the journal: the engine owns the state and the panel never keeps its own.",
      "The orchestrator is built under the same discipline: no session audits its own change, and every audit finding is fixed with a test that is red on the audited commit and green after.",
    ],
    outcome: [
      { metric: "8/8 tasks", caption: "closed with zero human intervention in an overnight pilot on the real backlog, then merged into the target app" },
      { metric: "2,007 / 2,008", caption: "tests passing in the last full suite run, 0 failing" },
      { metric: "0 npm deps", caption: "plain Node.js: the only moving parts are the agents it supervises" },
      { metric: "1,348 commits", caption: "in 56 days, with 418 independent audit reports archived next to the code" },
    ],
    annotation:
      "The independent audit of that pilot came back 'approved with limits', and the limits are listed, not hidden: process attribution detects rather than prevents, and the engine still stops for a human whenever it cannot prove what happened.",
  },
  {
    slug: "cuepilot",
    index: "007",
    name: "CuePilot",
    tagline:
      "A live prompter for presenting my own technical spikes: it hears the question and brings up the answer from my notes in about two seconds",
    stamps: ["BETA", "PERSONAL"],
    stack: ["Kotlin", "Jetpack Compose", "Electron", "React", "TypeScript", "Deepgram", "Claude API"],
    period: "2026",
    url: "https://github.com/junior8adlt/CuePilot-showcase",
    keyMetric: "1.95 s to an answer, measured on device",
    situation:
      "When I present a technical spike to my team, the hard questions arrive mid-sentence: why this queue and not that one, what the p99 is, what the rollback looks like. The answers are in my notes, just not in my head at that exact second. CuePilot listens to the meeting, notices when someone asks me something, and brings up a short answer drawn from my own spike notes, fast enough to matter while the question is still in the air. It started as a Windows desktop app and was then ported to native Android, so a phone on the desk can do it with no meeting-platform integration.",
    evidence: [
      {
        metric: "latency is the product",
        caption:
          "a correct answer eight seconds late is just silence; every stage is budgeted against time to the first word",
      },
      {
        metric: "one mic, many voices",
        caption:
          "on Android a single phone microphone hears the whole room, so the app has to tell my voice from everyone else's",
      },
      {
        metric: "21 audit findings",
        caption:
          "an independent review of the Android port over 4 rounds: a last sentence lost on pause, stale answers after a context change, speaker labels on the wrong clock",
      },
    ],
    visuals: [
      {
        src: "/exhibits/cuepilot-answer.webp",
        title: "cuepilot android — answer",
        caption:
          "A question heard in the room, answered from the prepared FAQ in 2.1 s. The demo note and team are fictional.",
        width: 780,
        height: 1690,
      },
      {
        src: "/exhibits/cuepilot-calibrate.webp",
        title: "cuepilot android — voice calibration",
        caption:
          "Fifteen seconds reading aloud so a single microphone can learn which voice is mine.",
        width: 780,
        height: 1690,
      },
      {
        src: "/exhibits/cuepilot-faq.webp",
        title: "cuepilot android — prepared FAQ",
        caption:
          "Twenty likely questions generated from the note before the meeting; a match answers instantly.",
        width: 780,
        height: 1690,
      },
    ],
    diagnosis:
      "Model quality was never the bottleneck; time to the first word was, and after that, correctness under concurrency. So the pipeline precomputes everything it can (cached context, a pre-generated FAQ), starts generating the instant a question is detected, and makes stale or cancelled results structurally impossible to show. On Android the hardest bugs lived in timing: sessions overlapping, pause cutting off the last sentence, and 'who spoke' computed on the phone's wall clock while the transcript runs on audio time.",
    intervention: [
      "Streaming pipeline: audio → Deepgram Nova-3 over a raw WebSocket → sentence buffer → a fast classifier with JSON-schema output that detects questions → Claude streams the answer onto a card that times itself from question to first word.",
      "Prompt caching with a 1-hour TTL on the instructions and spike notes, pre-warmed when listening starts so the first question never pays for the cache write. About 20 likely questions are pre-generated per note and answer instantly on a match, keyed by a hash of note, context and role so they invalidate when any of those change.",
      "Desktop: two independent audio channels, my microphone and the system audio through WASAPI loopback, so who is speaking is physical rather than inferred.",
      "Android: one microphone, so speaker diarization plus a 15-second voice calibration and an 'I'm speaking' switch, all modeled as intervals on the audio clock (Deepgram's zero is the first chunk sent), with final transcripts split word by word per speaker.",
      "Session correctness: numbered sessions with start and stop serialized behind a mutex; pause sends CloseStream and drains final results for up to 3 s so the last sentence survives; a detection epoch discards in-flight classifications after a reset; an open Claude stream is cancelled for real through the async client and coroutine cancellation (a connection still being opened is the one documented limit).",
      "Deepgram closes the stream (code 1006) when custom vocabulary passes 500 tokens, and PascalCase identifiers tokenize worse than estimates suggest; a per-word estimator with hard caps stays under the limit, with one retry without keyterms if the stream still dies.",
      "Privacy by construction: my own API keys, encrypted with AES-GCM in Android Keystore and excluded from backups; no server in between; audio is never stored.",
    ],
    outcome: [
      { metric: "1.95 s", caption: "from question to answer through the prepared FAQ, measured live on a Galaxy S25 Ultra" },
      { metric: "4.4 s", caption: "for a live streamed answer on the same device" },
      { metric: "52 tests", caption: "unit tests on the Android port, up from 19, most of them regressions pinned to audit findings" },
      { metric: "1-day port", caption: "desktop to native Android in five branches, then four rounds of independent audit" },
    ],
    annotation:
      "A personal tool for presenting my own work: one user, my notes, my keys. The lesson it taught me is in the outcome numbers: a right answer three seconds late is no answer at all.",
  },
  {
    slug: "dato-intruso",
    index: "008",
    name: "Dato Intruso",
    tagline:
      "A code-only animation pipeline that ships a sourced short video every day, and refuses to render one that repeats the last",
    stamps: ["LIVE", "PERSONAL"],
    stack: ["Node.js", "Canvas 2D", "ffmpeg", "Python", "headless Chrome", "ElevenLabs", "YouTube Data API"],
    period: "2026 — present",
    url: "https://www.youtube.com/@datointruso",
    keyMetric: "9 videos · 86 scenes · 9 days",
    situation:
      "Dato Intruso is a Spanish-language curiosity channel: one vertical video a day on YouTube, TikTok, Instagram and Facebook, every fact with a source, told as a paper-cutout theater. Two constraints made it an engineering problem. Every frame is drawn by code, with no AI video generators. And platforms penalize channels that look templated, while a daily cadence pushes a one-person operation toward exactly that.",
    evidence: [
      {
        metric: "1 video / day",
        caption:
          "fact-check, script, voice, animation, mix and four platform uploads, every day, by one person and a team of agents",
      },
      {
        metric: "73.5 s vs 50–55 s",
        caption:
          "the first narration ran far longer than the script estimated: any timing guessed from text drifts",
      },
      {
        metric: "26–30 dB too quiet",
        caption:
          "the first video's key sound effect sat buried under the voice, mixed inside the music track",
      },
    ],
    visuals: [
      {
        src: "/exhibits/dato-intruso-contact-sheet.webp",
        title: "review — contact sheet at 2 fps",
        caption:
          "What gets reviewed before anything ships: the video as a 2 fps contact sheet, checked frame by frame for broken cuts, captions and staging.",
        width: 2226,
        height: 1686,
      },
      {
        src: "/exhibits/dato-intruso-frame.webp",
        title: "historia nº 1 — 22.6 s",
        caption:
          "One frame, drawn entirely in code: paper pieces with cast shadows, characters on twos, captions timed word by word to the voice.",
        width: 780,
        height: 1387,
      },
      {
        src: "/exhibits/dato-intruso-safe-zones.webp",
        title: "thumbnail — safe-zone check",
        caption:
          "Thumbnails are checked automatically at small size, with the areas the platforms' own UI covers hatched out.",
        width: 540,
        height: 960,
      },
    ],
    diagnosis:
      "'Don't look like a template' cannot be a judgment made by eye on video forty; it has to be a contract the build enforces. The same goes for sync and loudness: anything judged by ear drifts. So everything that can drift is measured (timing from character-level voice alignment, loudness in LUFS, repetition against a registry of past videos), and the build stops when a measurement fails.",
    intervention: [
      "Each video is a JavaScript module that draws every frame on a 2D canvas at 1080×1920, 30 fps: paper pieces with shadows, hand-cut shapes, parallax layers. Characters animate on twos (12 poses per second) while the camera moves continuously, and that mix is what reads as stop-motion.",
      "The narration comes back with character-level timestamps, turned into word timings that drive scene cuts, word-by-word captions, the stamp's entrance and sound events. Captions with numerals are matched to the spoken words ('2009' ↔ 'dos mil nueve'); if any caption fails to match, the build stops and says where. Voice is cached by a sha256 fingerprint, so a re-render never pays for it twice.",
      "Anti-template registry: a catalog of 8 structures, 8 hooks, 7 shot types and 8 thumbnail compositions. Each video declares its choices, and the build refuses to render if the same structure, hook and thumbnail appear in the last 6 videos of its topic; it warns on repeated tempo, stamp timing, or three structures in a row.",
      "Scenes render in parallel processes, each to its own file: 72 s with 3 workers, 48 s with 8, measured, with about 1.2 GB per process as the real ceiling.",
      "Music is synthesized in Python with no samples; narrative sound effects live on a dedicated foreground track leveled with EBU R128 to 3 dB under the voice; the master is normalized to −16 LUFS with two-pass linear loudnorm, which the build verifies.",
      "The per-topic 'DATO Nº' stamp uses SVG filters a canvas cannot render, so headless Chrome pre-renders it to transparent frames, cached by a fingerprint of its source and fonts.",
      "Agents with separate roles: Claude writes the scripts, films and tools; separate agents check every fact against primary sources and measure topic demand; one session animates each video. I approve the topic, the script and the cover.",
    ],
    outcome: [
      { metric: "9 in 9 days", caption: "videos shipped since launch: 8 distinct structures, tempo from 66 to 104 bpm" },
      { metric: "86 scenes", caption: "drawn entirely in code, ~19k lines of engine, films and audio" },
      { metric: "−16.0 LUFS", caption: "measured master loudness, two-pass linear normalization checked by the build" },
      { metric: "48 s", caption: "to render a video's scenes in parallel, down from 72 s" },
    ],
    annotation:
      "The audience is still small: a dozen subscribers and a few hundred to a few thousand views per video. This case is about the pipeline, not the reach. The narration is a synthetic voice, labeled as AI wherever a platform asks.",
  },
];
