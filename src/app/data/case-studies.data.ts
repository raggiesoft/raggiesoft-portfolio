/**
 * =============================================================================
 * File: src/app/data/case-studies.data.ts
 * Application: Michael P. Ragsdale — Engineering & Section 508 Portfolio
 * Domain: https://michaelpragsdale.com
 * License: MIT License
 * =============================================================================
 * READ-ALONG TEACHING OVERVIEW (100-Level JavaScript & Engineering Guide):
 *
 * 1. What is this file, and what views does it power?
 *    `case-studies.data.ts` holds `ARCHITECTURAL_CASE_STUDIES` (`CASE-01`
 *    through `CASE-09`)—concrete problem-to-solution engineering studies across
 *    municipal operations, public higher-education LMS migration, native desktop
 *    suites, accessible HTML5 `<canvas>` interfaces, zero-database infrastructure,
 *    Win32 C++20 compiler tooling, Collector DVD-ROM / `msi.dll` Install-on-Demand
 *    dogfooding, `Story Cinema™` Applied Generative AI & zero-token Python visual
 *    media engineering, and Multimodal Agentic Software Engineering (connecting
 *    lived cerebral palsy & autistic situational mutism ergonomics to modular
 *    `SKILL.md`/`llms.txt` specs and deterministic pre-push Section 508/CI gates).
 *
 *    This dataset drives:
 *      - **Home Dossier (`/`)**: Summary cards for quick recruiter scanning.
 *      - **Section Landing Page (`/case-studies`)**: Dedicated 9-study overview
 *        with Role-Lens filtering.
 *      - **Individual Deep-Dive Pages (`/case-studies/:id`)**: Full step-by-step
 *        implementation breakdowns, verification strategies, and architectural
 *        trade-offs!
 * =============================================================================
 */

import type { ArchitecturalCaseStudy } from './portfolio.types.ts';

/**
 * Nine deep-dive Engineering, Applied GenAI, Desktop & Section 508 Web Case Studies.
 */
export const ARCHITECTURAL_CASE_STUDIES: readonly ArchitecturalCaseStudy[] = [
  {
    id: 'activenet-municipal-etl',
    shortName: 'CASE-01 • ActiveNet Data',
    code: 'CASE-01',
    title: 'ActiveNet Operational Data Transformation & Structured Reference Architecture',
    organization: 'City of Virginia Beach — Parks & Recreation',
    timeframe: 'May 2023 – Present',
    lenses: ['data-etl'],
    problemStatement:
      'ActiveNet stores detailed recreation center room-rental and reservation datasets, yet parsing raw multi-screen reservation views mid-shift is slow during high-volume weekend facility operations.',
    architecturalSolution:
      'Applied structured data-transformation habits to municipal facility operations: extracted weekend scheduling datasets from ActiveNet, normalized multi-room reservation records, and structured them into standardized, at-a-glance operational reference guides with clear tabular hierarchy.',
    quantifiedImpact: [
      { label: 'Operational Output', value: 'Standardized Weekend Reference' },
      { label: 'Information Structure', value: 'Consistent Tabular Hierarchy' },
      { label: 'Operational Benefit', value: 'At-a-Glance Staff Lookup' }
    ],
    technologies: ['ActiveNet', 'Operational Data Transformation', 'Structured Information Architecture', 'Workflow Optimization'],
    referenceLinks: [
      { label: 'Inspect Municipal Experience Role (/experience/city-of-virginia-beach)', url: '/experience/city-of-virginia-beach' },
      { label: 'Download Resume (PDF)', url: 'https://assets.raggiesoft.com/portfolio/documents/resume/mragsdale-resume.pdf' }
    ],
    ogTitle: 'CASE-01: ActiveNet Operational Data Transformation',
    ogDescription:
      'Municipal case study: normalizing multi-room ActiveNet scheduling datasets into structured, rapid-lookup operational reference tables in Virginia Beach.',
    vitalStats: [
      { label: 'Case Identifier', value: 'CASE-01 • Municipal Data Workflows' },
      { label: 'Organization', value: 'City of Virginia Beach Parks & Recreation' },
      { label: 'Source Platform', value: 'ActiveNet Recreation Management', isBadge: true },
      { label: 'Primary Outcome', value: 'Zero-Friction Shift Lookup', isBadge: true }
    ],
    implementationSteps: [
      {
        title: '1. Raw Multi-View Dataset Extraction',
        detail:
          'Exported multi-day facility reservation, room-setup, and time-window records from ActiveNet where raw screen layouts scattered critical operational fields across separate views.'
      },
      {
        title: '2. Record Normalization & Time-Block Ordering',
        detail:
          'Consolidated split multi-room bookings, standardized setup/teardown timestamps, and deduplicated recurring facility notes into a predictable chronological schema.'
      },
      {
        title: '3. High-Readability Tabular Information Architecture',
        detail:
          'Formatted normalized schedules with consistent column alignment, clear visual hierarchy, and scannable room/time groupings so on-duty staff verify weekend operations in seconds.'
      },
      {
        title: '4. On-Site Workstation & ActiveNet Workflow Troubleshooting',
        detail:
          'Served as a go-to resource helping fellow staff navigate ActiveNet edge cases, account lookups, and workstation bottlenecks during peak facility traffic.'
      }
    ],
    verificationAndTradeoffs: [
      'Cross-checked normalized weekend reference tables against live ActiveNet reservation ledgers prior to peak Saturday/Sunday shifts so last-minute room changes or multi-zone overlaps were caught ahead of time.',
      'Designed the layout around zero-training scannability: any staff member stepping up to the desk can read room assignments, time windows, and operational notes immediately without clicking through nested software screens.'
    ]
  },
  {
    id: 'odu-section-508-gatekeeper',
    shortName: 'CASE-02 • ODU 508 & LMS',
    code: 'CASE-02',
    title: 'PLE & Canvas LMS Migration: Source-Level HTML5 & WCAG / Section 508 Web Engineering',
    organization: 'Old Dominion University (ODU Online)',
    timeframe: 'Nov 2019 – Jul 2022',
    lenses: ['accessibility', 'architecture', 'data-etl'],
    problemStatement:
      'Across ODU Online’s custom Personal Learning Environment (PLE) and transition to the Canvas Learning Management System (LMS), hundreds of university course modules contained legacy visual-only markup (such as <td style="font-weight: bold;"> cells and unlabeled interactive widgets) requiring source-code WCAG 2.1 AA and Revised Section 508 web compliance.',
    architecturalSolution:
      'Audited and refactored course source HTML and CSS using Deque axe, WAVE, manual keyboard focus testing, and JAWS/NVDA screen readers—converting visual layouts into semantic HTML5 (scoped table headers, landmarks, explicit labels) and authoring zero-dependency HTML/CSS Canvas templates adopted across university courses. Independently took initiative to build a Windows desktop batch utility (C# / .NET 5 and VB.NET, packaged via Inno Setup) that throttled CSV-queued PLE accessibility scans after browser SSO login and exported semantic HTML5 (<th scope="row">, aria-hidden) status logs—an architecture later expanded into RaggieSoft Accessibility Studio (.NET 11 WinForms + Monaco WebView2 IDE & SARIF 2.1.0 CLI).',
    quantifiedImpact: [
      { label: 'Web Standards', value: 'WCAG 2.1/2.2 AA & Section 508 Web' },
      { label: 'Testing & Tooling', value: 'Deque axe + JAWS/NVDA + C#/.NET' },
      { label: 'Reusable Output', value: 'HTML5 Templates & Studio IDE' }
    ],
    technologies: ['WCAG 2.1/2.2 AA', 'Section 508 Web', 'Semantic HTML5 & CSS', 'WAI-ARIA', 'Deque axe', 'JAWS / NVDA', 'Canvas LMS', 'C# / .NET 5 & .NET 11 WinForms', 'Inno Setup / MSI'],
    referenceLinks: [
      { label: 'Inspect ODU Online Experience Role (/experience/old-dominion-university)', url: '/experience/old-dominion-university' },
      { label: 'Inspect RaggieSoft Studio Architecture (/raggiesoft-studio)', url: '/raggiesoft-studio' },
      { label: 'Visit Accessibility Studio (raggiesoftstudio.com/accessibility-studio)', url: 'https://raggiesoftstudio.com/accessibility-studio' }
    ],
    ogTitle: 'CASE-02: ODU Online PLE & Canvas Section 508 Web',
    ogDescription:
      'Higher-ed web accessibility case study at Old Dominion University: source HTML5/CSS refactoring, Canvas LMS templates, JAWS/NVDA, and C#/.NET QA tools.',
    ogImageUrl: 'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-accessibility-studio.jpg',
    ogImageAlt:
      'RaggieSoft Accessibility Studio workstation evolved from the Old Dominion University PLE batch QA scanner — featuring source HTML5/ARIA auditing, Monaco diffs, and SARIF 2.1.0',
    vitalStats: [
      { label: 'Case Identifier', value: 'CASE-02 • Higher-Ed LMS Accessibility' },
      { label: 'Institution', value: 'Old Dominion University (ODU Online)' },
      { label: 'Compliance Scope', value: 'Code-Level WCAG 2.1 AA & Section 508 Web', isBadge: true },
      { label: 'Automation Lineage', value: '.NET 5 PLE Scanner -> .NET 11 Studio IDE', isBadge: true }
    ],
    implementationSteps: [
      {
        title: '1. Source-Code HTML5 & CSS Refactoring (PLE -> Canvas LMS)',
        detail:
          'Inspected raw course module HTML/CSS directly rather than relying on WYSIWYG guesses—replacing fake bold table cells (<td style="font-weight: bold;">) with genuine <th scope="col"> / <th scope="row"> headers, fixing skipped heading hierarchies, and eliminating layout tables.'
      },
      {
        title: '2. Reusable Zero-Dependency Canvas LMS Course Templates',
        detail:
          'Engineered clean, copy-ready semantic HTML5 and CSS module templates compliant with Canvas LMS’s strict HTML allowlist so instructional designers and faculty could publish accessible syllabi, callouts, and schedules from day one.'
      },
      {
        title: '3. Automated DOM Scanning Paired with Manual Screen-Reader Verification',
        detail:
          'Combined Deque axe and WAVE DOM inspections with hands-on keyboard-only Tab traversal and live speech verification in JAWS, NVDA, and VoiceOver to catch focus order, ARIA state, and link-disambiguation issues automated tools miss.'
      },
      {
        title: '4. Self-Initiated C# / .NET Batch QA Utility (Evolved into Accessibility Studio)',
        detail:
          'Built a Windows desktop utility (VB.NET v1.0 -> C# / .NET 5 WinForms v2.0 with Inno Setup) that queued CSV course URLs after university SSO authentication with polite rate-limiting and exported accessible semantic HTML5 status reports—laying the direct foundation for RaggieSoft Accessibility Studio (.NET 11 + Monaco WebView2).'
      }
    ],
    verificationAndTradeoffs: [
      'Canvas LMS strips <script> tags and external stylesheets inside course pages for student security, so every reusable template had to achieve responsive reflow (up to 400% zoom) and >= 4.5:1 contrast using strictly Canvas-safe semantic HTML5 and scoped styles.',
      'Pairing automated rule checks with real JAWS and NVDA listening passes ensured course pages were genuinely pleasant to navigate by heading and table shortcuts—not merely passing a linter score.'
    ],
    visualFiguresEyebrow: 'Engineering Lineage • From University .NET 5 Batch Utility to Commercial Workstation',
    visualFiguresHeading: 'Source-Level Web & LMS Accessibility Architecture Evolved from ODU Online',
    visualFigures: [
      {
        badge: '.NET 11 + Monaco IDE & SARIF CLI',
        title: 'RaggieSoft Accessibility Studio (Direct Evolution of the ODU PLE Scanner)',
        imageUrl: 'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-accessibility-studio.jpg',
        imageAlt:
          'RaggieSoft Accessibility Studio product banner highlighting source-level HTML5, WAI-ARIA, CSS, and WebVTT auditing, Monaco side-by-side refactoring diffs, Forced-Colors inspector, and SARIF 2.1.0 export',
        caption:
          'Expands the self-initiated C# / .NET 5 course scanner built at ODU Online into a full offline source-code WCAG 2.2 AA & Section 508 workstation IDE and CI gatekeeper.',
        fitContain: true
      },
      {
        badge: '< 50 KB WCAG 2.2 AA LMS Compiler',
        title: 'RaggieSoft Training Studio (Zero-Bloat Accessible LMS Courseware)',
        imageUrl: 'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-training-studio.jpg',
        imageAlt:
          'RaggieSoft Training Studio product banner highlighting plain-text Markdown slides, synchronized audio/WebVTT captions, < 50 KB zero-dependency player, and bundled VPAT 2.5',
        caption:
          'Applies lessons from university distance-learning modules to compile lightweight, semantic HTML5 and WebVTT-captioned LMS packages directly from plain-text Markdown.',
        fitContain: true
      }
    ]
  },
  {
    id: 'native-desktop-suite',
    shortName: 'CASE-03 • C++20/.NET/SwiftUI',
    code: 'CASE-03',
    title: 'Cross-Platform Native Desktop & Mobile Suite (Win32 C++20, .NET 11 WPF & Multiplatform SwiftUI)',
    organization: 'RaggieSoft Media (BookReader, ListeningRoom & Backstage Apps)',
    timeframe: '2025 – 2026',
    lenses: ['architecture', 'accessibility', 'data-etl'],
    problemStatement:
      'Readers and listeners wanted native offline desktop and mobile applications on Windows and Apple devices capable of downloading compressed book/audio archives and synchronizing live chapter soundtracks across apps without bundling a local database server.',
    architecturalSolution:
      'Engineered parallel native client suites in Win32 C++20 (static WebView2 BookReader & MIT Publishing Studio), C# / .NET 11 WPF (Visual Studio 2026 + RaggieSoft Setup Wizard & Inno Setup 7.1.1 installers for Windows x64/ARM64), and multiplatform SwiftUI (Xcode project targeting macOS, iOS, iPadOS, tvOS, and visionOS). Implemented shared core libraries consuming static CDN JSON APIs, bundled 7-Zip offline archive extraction, tri-directional cross-app IPC (Windows Named Pipes and Apple DistributedNotificationCenter / custom URL schemes), and full UIAutomation (Narrator/NVDA) and VoiceOver accessibility.',
    quantifiedImpact: [
      { label: 'Windows Stack', value: 'Win32 C++20 & .NET 11 WPF + IPC' },
      { label: 'Apple Stack', value: 'Multiplatform SwiftUI + StoreKit 2' },
      { label: 'Assistive Support', value: 'UIAutomation & VoiceOver Ready' }
    ],
    technologies: ['Win32 C++20', 'C# / .NET 11 WPF', 'SwiftUI', 'Named Pipes IPC', 'UIAutomation', 'VoiceOver', 'Inno Setup 7 / MSI', 'Static JSON APIs'],
    referenceLinks: [
      { label: 'Visit Desktop Launcher Portal (launcher.raggiesoft.com)', url: 'https://launcher.raggiesoft.com' },
      { label: 'Inspect Web Book Companion (books.raggiesoft.com)', url: 'https://books.raggiesoft.com' },
      { label: 'Inspect Web Audio Companion (music.raggiesoft.com)', url: 'https://music.raggiesoft.com' }
    ],
    ogTitle: 'CASE-03: C++20, .NET 11 & SwiftUI Native Suite Specs',
    ogDescription:
      'Cross-platform desktop/mobile suite: Win32 C++20, C#/.NET 11 WPF (Named Pipes IPC, UIAutomation), and SwiftUI (VoiceOver) consuming static JSON APIs.',
    vitalStats: [
      { label: 'Case Identifier', value: 'CASE-03 • Cross-Platform Native Clients' },
      { label: 'Windows Targets', value: 'Windows 11 x64 & ARM64 (C++20 & .NET 11)' },
      { label: 'Apple Targets', value: 'macOS, iOS, iPadOS, tvOS & visionOS', isBadge: true },
      { label: 'Local IPC Transport', value: 'Kernel Named Pipes (0 Open TCP Ports)', isBadge: true }
    ],
    implementationSteps: [
      {
        title: '1. Shared Core Domain & Offline Archive Engine (RaggieSoft.Core / RaggieSoftCore)',
        detail:
          'factored JSON catalog fetching, SHA-verified offline .7z/.zip archive extraction, and WebVTT (.vtt) timestamp parsing into shared C# and Swift core libraries consumed across all sibling apps.'
      },
      {
        title: '2. Zero-Port Cross-Application IPC Bridge',
        detail:
          'Connected BookReader, ListeningRoom, and Backstage on Windows using OS-kernel NamedPipeServerStream / NamedPipeClientStream (and DistributedNotificationCenter + custom URL schemes on Apple platforms) so turning a chapter queues its companion soundtrack locally without opening localhost TCP firewall ports.'
      },
      {
        title: '3. Native Screen-Reader Trees (WPF FlowDocument + SwiftUI Accessibility)',
        detail:
          'Compiled Markdown chapters into native WPF FlowDocument trees annotated with AutomationProperties (Name, HeadingLevel, LiveSetting) for Windows Narrator/JAWS/NVDA, and SwiftUI ScrollViewReader views with VoiceOver traits and MPNowPlayingInfoCenter Lock Screen controls.'
      },
      {
        title: '4. Flexible Consumer & Enterprise Packaging',
        detail:
          'Paired per-user %LOCALAPPDATA% Inno Setup 7.1.1 installers, RaggieSoftUpdate.exe (zero-runtime C++20 updater), and IExpress-style Task Dialog add-on micro-installers for offline book and studio-master album packs.'
      }
    ],
    verificationAndTradeoffs: [
      'Choosing OS-kernel Named Pipes over a local HTTP localhost server eliminated Windows Defender Firewall prompts and port-collision bugs on multi-user workstations.',
      'Consuming the exact same static CDN JSON manifests (toc.json, catalog.json, /api/v1/*.json) as the web PWAs guarantees 100% content parity across Windows, Mac, iPhone, iPad, and the web with zero backend API servers to maintain.'
    ],
    visualFiguresEyebrow: 'Native Windows Desktop UI • System Dark/Light Themes, Keyboard Accelerators & Sandboxed RaggieScript VM',
    visualFiguresHeading: 'Production Native Win32 Desktop Interface & Embedded Bytecode Sandbox',
    visualFigures: [
      {
        badge: 'Native Win32 Dark Theme',
        title: 'RaggieSoft StoreTrainer 2.0 — Full Library & Keyboard Accelerators (F5 / Ctrl+M)',
        imageUrl: 'https://assets.raggiesoft.com/storetrainer/screenshots/storetrainer-v2-library-dark.png',
        imageAlt:
          'Native Windows Dark Mode screenshot of RaggieSoft StoreTrainer 2.0 showing game and trainer library pane, launch sequence and save-game backup controls, and pinned shortcut cheat sheet',
        caption:
          'Native Windows desktop interface honoring OS Dark Mode, explicit keyboard mnemonics and function-key accelerators (F1, F5, Ctrl+M), and offline archive unpacking.',
        fitContain: true,
        expandable: true
      },
      {
        badge: '1998 Compact Mode • Light Theme',
        title: 'Single-Window Classic Compact Layout & High-DPI System Light Mode',
        imageUrl: 'https://assets.raggiesoft.com/storetrainer/screenshots/storetrainer-v2-compact-1998.png',
        imageAlt:
          'Native Windows Light Mode screenshot of RaggieSoft StoreTrainer 2.0 in Classic 1998 Single-Window Compact Mode with crisp Per-Monitor V2 DPI scaling',
        caption:
          'Pressing Ctrl+M switches instantaneously between the modern multi-pane organizer and a distraction-free single-column layout honoring native Windows system colors.',
        fitContain: true,
        expandable: true
      },
      {
        badge: 'Sandboxed RaggieScript (.rssc) VM',
        title: 'Embedded StoreScript Save-Game Patcher & Deterministic Self-Test Runner',
        imageUrl: 'https://assets.raggiesoft.com/storetrainer/screenshots/storetrainer-v2-storescript.png',
        imageAlt:
          'Screenshot of the StoreScript Save-Game Patcher modal executing a sandboxed RaggieScript (.rssc) module with automatic backup and passing 0 ms self-test log',
        caption:
          'Embeds the capability-sandboxed RaggieScript (.rssc) VM directly inside a native desktop utility—running static safety checks and unit self-tests before touching user files.',
        fitContain: true,
        expandable: true
      }
    ]
  },
  {
    id: 'dual-layer-canvas-a11y',
    shortName: 'CASE-04 • Canvas A11y',
    code: 'CASE-04',
    title: 'Dual-Layer Canvas Accessibility: 60fps HTML5 Graphics with Screen-Reader Parity',
    organization: 'RaggieSoft Media (lore.raggiesoft.com)',
    timeframe: '2025 – Present',
    lenses: ['accessibility', 'architecture'],
    problemStatement:
      'Standard HTML5 `<canvas>` elements render as an unlabeled bitmap surface, leaving keyboard-only and screen-reader users unable to inspect nodes, relationships, or spatial state.',
    architecturalSolution:
      'Built a Dual-Layer Canvas Synchronization pattern in TypeScript and React 19. While the render loop draws interactive 2D graphics on `<canvas>`, a state-synchronized parallel ARIA DOM layer exposes focusable controls, node relationships, and polite `aria-live` status updates to assistive technologies.',
    quantifiedImpact: [
      { label: 'Visual Frame Rate', value: '60 FPS 2D Canvas Render Loop' },
      { label: 'Assistive Parity', value: 'Synchronized Keyboard & ARIA Tree' },
      { label: 'Display Modes', value: 'Forced-Colors & Reduced-Motion Ready' }
    ],
    technologies: ['TypeScript', 'React 19', 'Next.js 16', 'HTML5 Canvas', 'ARIA Live Regions', 'WCAG 2.1 AA'],
    referenceLinks: [
      { label: 'Visit Live Lore Graph (lore.raggiesoft.com)', url: 'https://lore.raggiesoft.com' },
      { label: 'Inspect Web Property Spec (/web-apps/raggiesoft-lore)', url: '/web-apps/raggiesoft-lore' },
      { label: 'View Source on GitHub (MIT)', url: 'https://github.com/raggiesoft/raggiesoft-lore' }
    ],
    ogTitle: 'CASE-04: Dual-Layer HTML5 Canvas Accessibility',
    ogDescription:
      'How lore.raggiesoft.com pairs a 60fps 2D HTML5 Canvas force graph with a synchronized React 19 WAI-ARIA DOM tree for JAWS, NVDA, and VoiceOver parity.',
    ogImageUrl: 'https://assets.raggiesoft.com/raggiesoft-lore/images/og/default-og.jpg',
    ogImageAlt:
      'RaggieSoft Lore Archive Semantic Knowledge Graph visualization showing interconnected constellation nodes and directional relationship edges',
    vitalStats: [
      { label: 'Case Identifier', value: 'CASE-04 • Accessible Data Visualization' },
      { label: 'Live Deployment', value: 'lore.raggiesoft.com (Next.js 16 + React 19)' },
      { label: 'WCAG Criteria', value: '1.1.1, 1.4.1, 2.1.1, 2.4.7 & 4.1.3', isBadge: true },
      { label: 'Screen Readers', value: 'JAWS • NVDA • VoiceOver Verified', isBadge: true }
    ],
    implementationSteps: [
      {
        title: '1. Layer 1 — Decorative 60fps Force-Directed Canvas (aria-hidden="true")',
        detail:
          'Renders nodes, directional relationship edges, and distinct per-category geometric shapes (so color is never the sole visual cue) on a hardware-accelerated 2D <canvas> explicitly hidden from screen readers to prevent unlabeled bitmap noise.'
      },
      {
        title: '2. Layer 2 — Synchronized Keyboard-Focusable Node Directory',
        detail:
          'Exposes every visible graph node as a native HTML <button> grouped cleanly by category and search filter. Focusing or activating a node button pans/zooms the canvas camera to that exact node via centerOnNode().'
      },
      {
        title: '3. Layer 3 — Semantic Relationship Inspector & Polite Live Region',
        detail:
          'Renders the selected node’s inbound/outbound edges inside a structured <aside> drawer with clickable neighbor buttons so keyboard and screen-reader users traverse graph hops effortlessly while aria-live="polite" announces filter changes.'
      }
    ],
    verificationAndTradeoffs: [
      'Rather than attempting brittle canvas hit-region shims, keeping interactive controls as genuine semantic HTML <button> elements alongside the canvas guarantees native Tab order, :focus-visible outlines, Windows Forced-Colors borders, and touch screen reader exploration out of the box.',
      'Honoring prefers-reduced-motion: reduce dampens force-layout spring animations and smooth camera pans so motion-sensitive users can explore complex relationship graphs comfortably.'
    ]
  },
  {
    id: 'cascade-protocol-decoupling',
    shortName: 'CASE-05 • 21-App CI/CD',
    code: 'CASE-05',
    title: '21-Application DRY Web Decoupling & Single-Command CI/CD',
    organization: 'RaggieSoft Infrastructure (NYC1 Linux VPS + S3 CDN)',
    timeframe: '2024 – 2026',
    lenses: ['architecture', 'devops', 'data-etl'],
    problemStatement:
      'Hosting corporate licensing, 40+ music albums, serialized books, interactive visualizations, developer/accessibility Studio suites, and an engineering portfolio inside one monolithic repository created tight coupling—while adding SQL databases would increase patching overhead and attack surface.',
    architecturalSolution:
      'Decoupled the platform into 21 focused web applications (`michaelpragsdale.com`, `raggiesoftstudio.com`, `raggiesoft.dev` + `raggiescript.raggiesoft.dev` & `finsharp.raggiesoft.dev`, `raggiesoft.com`, and fifteen `*.raggiesoft.com` subdomains including `updates.raggiesoft.com`) with strict DRY role separation (`waystation` as global directory & 404 router, `jessica` as project backstories, `launcher` as consumer desktop hub, `raggiesoftstudio.com` & `raggiesoft.dev` as B2B/engineering portals) backed by flat-file JSON/Markdown repositories plus DigitalOcean Spaces CDN (`assets.raggiesoft.com`). Automated builds, validation, and non-root server deployments via `jenna-sync.sh` and `sarah-deploy.sh`.',
    quantifiedImpact: [
      { label: 'SQL Attack Surface', value: '0 Relational Databases' },
      { label: 'Live Web Applications', value: '21 Decoupled Production Apps' },
      { label: 'Release Workflow', value: 'Automated Pre-Push Build Gates' }
    ],
    technologies: ['Angular 19', 'PHP 8.5 MVC', 'Svelte 5', 'Astro 6', 'Nuxt 4', 'Alpine.js 3', 'Next.js 16', 'Node.js ESM / Web Awesome', 'Nginx', 'DigitalOcean Spaces'],
    referenceLinks: [
      { label: 'Inspect CI/CD Tooling Suite (/build-team)', url: '/build-team' },
      { label: 'Browse All 21 Web Apps (/web-apps)', url: '/web-apps' },
      { label: 'Visit Global Waystation Directory (waystation.raggiesoft.com)', url: 'https://waystation.raggiesoft.com' }
    ],
    ogTitle: 'CASE-05: 21-App Zero-Database Web & CI/CD Topology',
    ogDescription:
      'How 21 decoupled web applications run on one hardened Ubuntu/Nginx VPS with zero SQL databases, S3 CDN sync, and automated pre-push build gates.',
    vitalStats: [
      { label: 'Case Identifier', value: 'CASE-05 • Cloud & Release Engineering' },
      { label: 'Production Host', value: 'DigitalOcean NYC1 Ubuntu VPS + Nginx' },
      { label: 'CDN Offload', value: 'DigitalOcean Spaces S3 + Cloudflare TLS 1.3', isBadge: true },
      { label: 'Deployment Model', value: 'Non-Root Pull CD + Showroom Minifier', isBadge: true }
    ],
    implementationSteps: [
      {
        title: '1. Subdomain-per-Concern & DRY Role Boundaries',
        detail:
          'Assigned each domain a clear responsibility—keeping consumer apps jargon-free on *.raggiesoft.com, centralizing the global directory & wildcard 404 handler on waystation.raggiesoft.com, and dedicating michaelpragsdale.com, raggiesoftstudio.com, and raggiesoft.dev to developer and engineering architecture.'
      },
      {
        title: '2. Pre-Push Polyglot Build & SEO Gate (jenna-sync.sh + validate-network-seo.mjs)',
        detail:
          'Compiles every static and SSR bundle locally, verifies robots.txt, sitemap.xml, IndexNow keys, genuine HTTP 404 pages (zero soft-404s), and cross-site book/music deep links before any Git commit is pushed.'
      },
      {
        title: '3. Vault-Isolated Media & Differential S3 CDN Sync',
        detail:
          'Keeps lossless 24-bit WAV masters in a private local vault (/raggiesoft-vaults) off public cloud buckets while syncing normalized streaming MP3s, WebVTT captions, and artwork to assets.raggiesoft.com via rclone.'
      },
      {
        title: '4. Non-Root Pull Deployment & Production Minification (sarah-deploy.sh)',
        detail:
          'Polls GitHub origin/main on NYC1 as an unprivileged user (EUID != 0), promotes compiled bundles into /var/www/* via atomic rsync, and minifies deployed files (gated by php -l and node --check) while preserving 100% of teaching comments on GitHub.'
      }
    ],
    verificationAndTradeoffs: [
      'Eliminating relational databases across content/catalog properties removes SQL injection vectors, credential rotation overhead, and RAM-hungry database daemons—allowing a single lean Ubuntu Droplet to serve all 21 Nginx virtual hosts effortlessly.',
      'Pull-based deployments on NYC1 avoid storing production SSH private keys inside external CI providers while still promoting verified commits live within minutes.'
    ]
  },
  {
    id: 'raggiesoft-delivery-studio',
    shortName: 'CASE-06 • RaggieSoft Studio',
    code: 'CASE-06',
    title: 'RaggieSoft Studio — Unified Win32 C++20 Delivery Studio, MPL-2.0 Prism/Capsule & Automated VPAT 2.5',
    organization: 'Enterprise Software Delivery & Accessibility Platform (raggiesoftstudio.com)',
    timeframe: '2026 – Present',
    lenses: ['architecture', 'accessibility', 'devops'],
    problemStatement:
      'Historically, legacy vendors split application installers (setup.exe), optical/USB launchpads (autorun.exe), and desktop update shelves into separate commercial SKUs—forcing teams to maintain binary project blobs, gigabyte-scale runtimes, and inaccessible fixed-pixel dialogs without Section 508 VPAT verification.',
    architecturalSolution:
      'Engineered RaggieSoft Studio (raggiesoftstudio.com & raggiesoft.dev), led by flagship RaggieSoft Delivery Studio in zero-dependency static /MT Win32 C++20 across x64 and ARM64: 12-view DeliveryStudio.exe IDE, rsdeliver.exe .rsdp/.rsds compiler, ~320 KB .ico-only Stage 1 Web EXE (RsWebStub.exe) handing off to context-aware Stage 2 SetupWizard.exe (release-manifest.json vs. offline disc-manifest.json), SDDL-hardened Package Cache & .MSP servicing, RsscMsiCa.dll custom actions, open-source MPL-2.0 RaggieSoft Prism (msiprism.exe) & Capsule (rswsfx.exe), 20-chapter offline RaggieSoftHelp.exe, offline NIST P-256 ECDSA licensing, automated HTML5 VPAT 2.5 emission (--emit-vpat), and MIT-licensed RaggieScript (.rssc)—anchoring an 8-product (4 × 2) ecosystem.',
    quantifiedImpact: [
      { label: 'Flagship Workstation', value: 'Delivery Studio (Unified 3-in-1)' },
      { label: 'Native Outputs', value: 'Stage 1/2 EXEs • x64/ARM64 MSI • F1 Help' },
      { label: 'Compliance & OSS', value: 'HTML5 VPAT 2.5 • MPL-2.0 Prism/Capsule' }
    ],
    technologies: ['Native Win32 C++20 (/MT)', 'Two-Stage RsWebStub + SetupWizard', 'Windows Installer SQL (msiquery.h)', 'MPL-2.0 Prism & Capsule', 'RaggieScript (.rssc Bytecode VM & LSP)', 'NIST P-256 ECDSA (bcrypt.dll)', 'HTML5 VPAT 2.5 (--emit-vpat)'],
    referenceLinks: [
      { label: 'RaggieSoft Studio Explainer (/raggiesoft-studio)', url: '/raggiesoft-studio' },
      { label: 'Explore Delivery Studio (raggiesoftstudio.com/delivery-studio)', url: 'https://raggiesoftstudio.com/delivery-studio' },
      { label: 'Visit Open-Source Hub (raggiesoft.dev)', url: 'https://raggiesoft.dev' }
    ],
    ogTitle: 'CASE-06: RaggieSoft Studio — C++20 Delivery & VPAT 2.5',
    ogDescription:
      'Native Win32 C++20 RaggieSoft Delivery Studio, Two-Stage Web/DVD Setup, MPL-2.0 Prism & Capsule, RaggieScript, and automated HTML5 VPAT 2.5.',
    ogImageUrl: 'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-delivery-studio.jpg',
    ogImageAlt:
      'RaggieSoft Delivery Studio — Zero-dependency static /MT Win32 C++20 MSI, Two-Stage Web EXE, Collector DVD Hub, and automated VPAT 2.5 workstation',
    vitalStats: [
      { label: 'Case Identifier', value: 'CASE-06 • RaggieSoft Studio Platform' },
      { label: 'Suite Portals', value: 'raggiesoftstudio.com • raggiesoft.dev' },
      { label: 'Flagship Workstation', value: 'Delivery Studio (Coming Soon)', isBadge: true },
      { label: 'Governance', value: 'Common Paper SLA v1.1 + MPL-2.0 + MIT', isBadge: true }
    ],
    implementationSteps: [
      {
        title: '1. Unified Plain-Text ASTs (.rsdp, .rsds, .rsdi) & Two-Stage Web/DVD Manifests',
        detail:
          'Consolidated installer, collector launchpad, kiosk, and app-shelf schemas into Git-diffable .rsdp/.rsds manifests paired with release-manifest.json and offline disc-manifest.json—emitting CC BY 4.0 EBNF/JSON schemas, llms.txt, and SKILL.md specs directly from constexpr tables.'
      },
      {
        title: '2. Stage 1 .ico-Only Web EXE (RsWebStub.exe) & Wine/Whisky-Safe ZIP Unpacking',
        detail:
          'Compiled a ~320 KB static /MT x64 bootstrapper embedding only the author’s multi-DPI .ico + custom caption, OS Light/Dark/High-Contrast styling, pause-on-Cancel confirmation, streaming bcrypt.dll SHA-256 verification, and in-process RFC 1951 ZIP extraction (never shelling out to tar.exe).'
      },
      {
        title: '3. Direct Windows SDK SQL, BYO Authenticode Signing & MPL-2.0 Prism/Capsule',
        detail:
          'Calls MsiOpenDatabaseW, FCICreate, and bcrypt.dll ECDSA P-256 directly from static /MT C++20 to build signed x64/ARM64 .msi/.msm/.mst/.msp packages (Cert Store, .PFX, or Azure Artifact Signing), offline .rswlic licenses, RaggieSoft Prism (msiprism.exe), and RaggieSoft Capsule (rswsfx.exe).'
      },
      {
        title: '4. Stage 2 Immersive SetupWizard, RaggieScript (.rssc) & Automated VPAT 2.5',
        detail:
          'Pairs borderless MonitorFromWindow world/launchpad immersion (dual-palette Light/Dark themes, Reduced Motion, SPI_GETSCREENREADER startup mute, themed in-canvas modals) with RaggieScript RSWBC2 bytecode, 20-chapter RaggieSoftHelp.exe, and --emit-vpat.'
      }
    ],
    verificationAndTradeoffs: [
      'Calling stock System32 APIs (msi.dll, cabinet.dll, Msftedit.dll, gdiplus.dll) from static /MT C++20 eliminates multi-hundred-megabyte runtime prerequisites on customer machines while guaranteeing instant cold start across x64 and ARM64.',
      'Pairing Common Paper SLA v1.1 commercial governance (including a $0 Community tier at v1.0 GA for solo devs, OSS, schools, non-profits, and small teams < 5 devs & < $1M revenue) with MPL-2.0 Prism/Capsule utilities and never paywalling WCAG 2.2 AA runtime accessibility keeps enterprise procurement clean and open standards accessible.'
    ],
    visualFiguresEyebrow: 'Native Win32 C++20 Workstations • Commercial B2B & Free MIT Creator Suite',
    visualFiguresHeading: 'RaggieSoft Studio Flagship & Companion Workstations',
    visualFigures: [
      {
        badge: 'Flagship Win32 C++20 Workstation',
        title: 'RaggieSoft Delivery Studio — Unified MSI, Two-Stage Web EXE, DVD Hubs & VPAT 2.5',
        imageUrl: 'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-delivery-studio.jpg',
        imageAlt:
          'RaggieSoft Delivery Studio 3D box and architectural card detailing Two-Stage Tiny Web EXE, Enterprise MSI, Collector DVD Hubs, static /MT Win32 C++20 (x64 & ARM64), and VPAT 2.5',
        caption:
          'Consolidates Windows 11 x64 & ARM64 .msi/.msm/.mst/.msp compilation, ~320 KB .ico-only web bootstrappers, Collector DVD launchpads, kiosks, and --emit-vpat into one zero-dependency C++20 toolchain.',
        fitContain: true
      },
      {
        badge: 'Clean-Room .CHM/.HLP Rescue & F1',
        title: 'RaggieSoft Help Studio — Sub-5ms Named-Pipe F1 Viewer & Static Reference Portals',
        imageUrl: 'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-help-studio.jpg',
        imageAlt:
          'RaggieSoft Help Studio 3D box and architectural card detailing legacy .CHM/.HHP import, modular .rshm packs, standalone C++20 viewer, Named Pipe F1 routing, and VPAT 2.5',
        caption:
          'Rescues legacy Microsoft HTML Help (.chm) and WinHelp (.hlp) archives into < 650 KB offline C++20 F1 viewers (dogfooded inside Delivery Studio) and three-column web documentation portals.',
        fitContain: true
      },
      {
        badge: '100% Free MIT Creator Workstation',
        title: 'RaggieSoft Publishing Studio — Digital Press, Branch Graph Auditor & BYO Signing',
        imageUrl: 'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-publishing-studio.jpg',
        imageAlt:
          'RaggieSoft Publishing Studio 3D box and architectural card detailing .EPUB/.DOCX/Markdown import, split-pane reader, Story Crossroads branch canvas, and BYO Authenticode add-on installers',
        caption:
          'Demonstrates our dual-license architecture: independent authors and educators get a free MIT-licensed native C++20 publishing IDE powered by the exact same WCAG 2.2 AA compliance engine.',
        fitContain: true
      }
    ]
  },
  {
    id: 'runebreaker-collector-delivery',
    shortName: 'CASE-07 • Runebreaker Dogfood',
    code: 'CASE-07',
    title: 'Runebreaker — Multi-Runtime Delivery Studio Dogfooding, msi.dll Install-on-Demand & Collector DVD-ROM Mastering',
    organization: 'RaggieSoft Home Flagship Title (Dogfooding Delivery & Help Studio)',
    timeframe: '2026 – Present',
    lenses: ['architecture', 'accessibility', 'devops'],
    problemStatement:
      'Because RaggieSoft Studio’s own compilers are zero-dependency static /MT Win32 C++20 binaries, packaging Studio alone would never stress-test external runtime prerequisite detection (.NET Desktop Runtime + Visual C++ Redistributable), .MSM Merge Module linking, progressive on-demand MSI feature streaming, or two-stage Web + multi-disc Collector’s Edition media authoring.',
    architecturalSolution:
      'Engineered Runebreaker: The Grand Decree—our flagship 60 FPS 2D action-platformer in framework-dependent C# / .NET 11 bridged via P/Invoke to a dynamic /MD C++20 audio engine DLL (.MSM Merge Module)—specifically to battle-test RaggieSoft Delivery Studio and Help Studio end-to-end. Pairs a tiny .ico-only Stage 1 web bootstrapper with a unified full-screen immersive setup.exe (release-manifest.json online vs. disc-manifest.json on DVD-ROM), invokes msi.dll (MsiConfigureFeatureW) during stage transitions to unpack Act II/III on demand, wires offline Help Studio F1 docs, and masters ISO-9660/UDF DVD-ROM + Sony/Philips Red Book CD-DA images.',
    quantifiedImpact: [
      { label: 'Dogfooded Toolchain', value: 'Delivery Studio • Help Studio' },
      { label: 'Progressive Delivery', value: 'Two-Stage EXE + msi.dll On-Demand' },
      { label: 'Collector Mastering', value: 'UDF DVD-ROM + Red Book CD-DA' }
    ],
    technologies: ['C# / .NET 11 (60 FPS + XInput)', 'Win32 C++20 (/MD .MSM & /MT Setup)', 'Windows Installer (MsiConfigureFeatureW & .MSP)', 'Delivery Studio (Two-Stage + DVD Hub)', 'Help Studio (Offline F1)', 'IMAPI2FS UDF ISO & Red Book CD-DA', 'WCAG High-Contrast Parity'],
    referenceLinks: [
      { label: 'Inspect RaggieSoft Studio Architecture (/raggiesoft-studio)', url: '/raggiesoft-studio' },
      { label: 'Inspect CASE-06: Delivery Studio (/case-studies/raggiesoft-delivery-studio)', url: '/case-studies/raggiesoft-delivery-studio' },
      { label: 'Listen to 1992 Soundtrack (music.raggiesoft.com)', url: 'https://music.raggiesoft.com/mana-canvas/1992-runebreaker-ost' },
      { label: 'Read Companion Novel (books.raggiesoft.com)', url: 'https://books.raggiesoft.com/runebreaker' }
    ],
    ogTitle: 'CASE-07: Runebreaker Dogfooding & On-Demand MSI',
    ogDescription:
      'How Runebreaker (.NET 11 + C++20 .MSM) battle-tests Delivery & Help Studio via Two-Stage Web/DVD setup, msi.dll Install-on-Demand & Red Book CD-DA.',
    vitalStats: [
      { label: 'Case Identifier', value: 'CASE-07 • End-to-End Studio Dogfooding' },
      { label: 'Runtime Testbed', value: '.NET 11 + /MD VcRedist2022 C++20 .MSM' },
      { label: 'Streaming Engine', value: 'msi.dll MsiConfigureFeatureW + Disc Source', isBadge: true },
      { label: 'Optical Outputs', value: 'Dual-Arch UDF DVD-ROM + 72:20 Red Book CD', isBadge: true }
    ],
    implementationSteps: [
      {
        title: '1. Deliberate Multi-Runtime Prerequisite & .MSM Merge Module Stress Test',
        detail:
          'Paired a framework-dependent C# / .NET 11 game executable (Runebreaker.exe across win-x64 and win-arm64 with XInput controller + keyboard/High-Contrast support) with a dynamic /MD C++20 native sound DLL (RunebreakerAudio.dll packaged inside a .MSM Merge Module) so Delivery Studio verifies and chains both .NET and Visual C++ runtime prerequisites on clean machines.'
      },
      {
        title: '2. "PlayGo"-Style Progressive Install-on-Demand via msi.dll (MsiConfigureFeatureW)',
        detail:
          'Lands the Sanctuary title hub and Act I immediately on disk while marking Acts II and III for on-demand installation. When the player completes Act I (or double-clicks an Act II/III .rbsave Save Crystal in Explorer), the transition screen invokes MsiConfigureFeatureW(..., INSTALLSTATE_LOCAL) against the SDDL-hardened Package Cache or mounted DVD-ROM to unpack the next act onto disk—while streaming bonus live concert audio directly off optical media (INSTALLSTATE_SOURCE) with zero hard-drive copy.'
      },
      {
        title: '3. Unified Full-Screen C++20 [CustomUI] Cockpit Across 5 Lifecycle Deliverables',
        detail:
          'Built RunebreakerSetupUi.dll against RaggieSoftSetupUiSdk.h (ABI v2) in static /MT C++20 to power Base Setup, Dual-Arch DVD-ROM Setup.exe, the Echoes of Sanctuary expansion add-on (locked to the host install path), Collector Suite, and universal wrapped .MSP binary delta patches—using borderless monitor-native fullscreen (zero ChangeDisplaySettings flicker on UAC prompts) with verified >= 5.2:1 WCAG 2.2 AA contrast and High-Contrast host fallback.'
      },
      {
        title: '4. Unified Delivery Studio DVD-ROM Hub, Help Studio Docs & Two-Disc Mastering',
        detail:
          'Compiled a unified context-aware setup.exe with Delivery Studio (running online via release-manifest.json or 100% offline via disc-manifest.json at the DVD root, switching live from Install to Play + Bonus Vault + Repair/Modify/Remove), wired Help Studio player documentation, and automated Disc 1 ISO-9660/Joliet/UDF DVD-ROM creation plus Disc 2 Sony/Philips Red Book Audio CD.'
      }
    ],
    verificationAndTradeoffs: [
      'Dogfooding our commercial packaging, showcase, and help compilers with a real multi-runtime game caught subtle real-world edge cases—such as UAC-disabled standard-user detection, locked host directories for expansion add-ons, and zero-UAC on-demand feature transitions via %ProgramData%\\Package Cache—before external B2B customers ever encounter them.',
      'Using monitor-native borderless windows instead of legacy ChangeDisplaySettings display-mode switches preserves crisp nearest-neighbor 16-bit pixel scaling while keeping Windows 11 Secure Desktop UAC dialogs, Alt+Tab, and screen-reader focus completely flicker-free.'
    ]
  },
  {
    id: 'story-cinema',
    shortName: 'CASE-08 • Story Cinema™',
    code: 'CASE-08',
    title: 'Story Cinema™ — Hybrid Generative AI Visual Theater, Zero-Token Python Media Pipelines & Human-in-the-Loop Direction',
    organization: 'The Listening Room (music.raggiesoft.com/story-cinema)',
    timeframe: '2026 – Present',
    lenses: ['architecture', 'accessibility', 'data-etl', 'devops'],
    problemStatement:
      'Current frontier diffusion video generators remain limited to 5-to-10-second clips—suffering severe multi-era character drift, assistive-wheelchair/prop warping, garbled on-screen text, rhythm desynchronization, and unsustainable token/rate-limit costs across 4-to-15-minute songs and 42-minute multi-chapter rock-opera features.',
    architecturalSolution:
      'Engineered Story Cinema™ (music.raggiesoft.com/story-cinema): a production hybrid visual format and offline 1080p FFmpeg renderer (render-story-cinema-mp4.py) that pairs anchor-seeded, character-consistent keyframe plates (26 locked multi-era character, 4-view vehicle, and unoccupied architectural set-piece reference sheets) with 8 GPU-accelerated Ken Burns camera vectors, live 4:3 telecine pan-and-scan, prefers-reduced-motion compliance, and human-verified WebVTT karaoke/caption sync—while offloading NTSC YCbCr VHS tape emulation, 1990s Kodak Gold 400 35mm film developing, and 1200x630 OpenGraph poster compositing to zero-token Python/Pillow CLIs and turning model hallucinations under HTTP 429 cooldowns into cohesive multi-album continuity.',
    quantifiedImpact: [
      { label: 'Post-FX & OG Token Cost', value: '0 AI Tokens (Python/Pillow)' },
      { label: 'Pre-Production Continuity', value: '26 Locked Reference Sheets' },
      { label: 'Motion & Caption Accessibility', value: 'Reduced-Motion + Human WebVTT' }
    ],
    technologies: [
      'Applied GenAI & Prompt Architecture',
      'Human-in-the-Loop (HITL) Direction',
      'Svelte 5 Runes ($state / $derived)',
      'Python 3 + Pillow (YCbCr VHS & 35mm)',
      'Multi-Core FFmpeg + EBU R128 (-14 LUFS)',
      'Human-Verified WebVTT (.vtt)',
      'WCAG 2.1 AA & Reduced Motion'
    ],
    referenceLinks: [
      { label: 'Experience Story Cinema™ Theater (music.raggiesoft.com/story-cinema)', url: 'https://music.raggiesoft.com/story-cinema' },
      { label: 'Watch 5-Chapter Feature (42:09)', url: 'https://music.raggiesoft.com/playlists/ad-astra-evolution' },
      { label: 'Inspect Listening Room PWA Spec (/web-apps/raggiesoft-music)', url: '/web-apps/raggiesoft-music' }
    ],
    ogTitle: 'CASE-08: Story Cinema™ Hybrid GenAI & 0-Token Media',
    ogDescription:
      'Why long-form AI video is not ready yet—and how Story Cinema™ pairs anchor-seeded GenAI, 8 GPU motion vectors, WebVTT sync & 0-token Python media CLIs.',
    ogImageUrl: 'https://assets.raggiesoft.com/engine-room-records/images/og/story-cinema-og.jpg',
    ogImageAlt:
      'Story Cinema™ Theater showcase poster from The Listening Room featuring widescreen starship keyframe cinematography and deterministic Python typography',
    vitalStats: [
      { label: 'Case Identifier', value: 'CASE-08 • Applied GenAI & Media Systems' },
      { label: 'Live Theater Hub', value: 'music.raggiesoft.com/story-cinema' },
      { label: 'Optical/Tape Post-FX', value: 'Deterministic Python (0 AI Tokens)', isBadge: true },
      { label: 'Future Video Readiness', value: 'Scene-Free Schema Ready for Motion AI', isBadge: true }
    ],
    implementationSteps: [
      {
        title: '1. Anchor-First 26-Sheet Visual Production Bible & 1x Serial API Metering',
        detail:
          'Eliminated cold-prompt drift by authoring 26 locked baseline sheets first—6 multi-era character lineups (teenagers through middle-aged adults, preserving distinct non-twin sibling faces, eyeglasses, and manual wheelchair geometry), 4 four-view vehicle turnarounds, and 16 unoccupied 2x2 architectural soundstage/set floorplans—and passing those exact JPEGs as visual anchors into 1x serialized image-generation requests to avoid concurrent HTTP 503 capacity collisions.'
      },
      {
        title: '2. Svelte 5 Browser Theater: 8 GPU Camera Vectors, Live 4:3 Telecine & WebVTT Sync',
        detail:
          'Built ListeningStageModal.svelte with track-scoped DOM keying, synchronous active-frame decoding (eliminating cross-chapter bitmap flashes), 8 GPU-accelerated CSS transform presets (push-in, pull-out, climb, descend, float, pan-left, pan-right, drift-up-right) that disable automatically under prefers-reduced-motion, live 4:3 telecine pan-and-scan over 16:9 masters, YouTube-style sliding artist watermarks, and millisecond-locked WebVTT (SYNC_TYPE: HUMAN_VERIFIED) closed captions.'
      },
      {
        title: '3. Zero-Token Deterministic Python Media Lab (VHS, 1990s 35mm & Layout A Posters)',
        detail:
          'Separated stochastic image synthesis from deterministic signal processing by building local Python/Pillow CLIs consuming 0 AI tokens: emulate-vhs.py (NTSC YCbCr 4:1:1 chroma subsampling, helical-scan head-switching jitter, and 3-phase VCR PLAY ▶ + 1987 chyron dissolves), emulate-1990s-35mm.py (Kodak Gold 400 silver-halide grain, highlight halation, and optional LED quartz date stamps like DEC 14 \'90), stamp-band-logo.py, and generate-song-og-cards.py (1200x630 SHA-256 cache-busted Layout A posters).'
      },
      {
        title: '4. Multi-Core 1080p FFmpeg Export & Future-Proof Motion-Video Schema',
        detail:
          'Engineered render-story-cinema-mp4.py to render YouTube-ready 1080p H.264 MP4 deliverables directly from private 24-bit Vault WAV masters normalized via 2-pass EBU R128 (-14 LUFS) at 0 AI credits—while structuring stageMedia entries (kind: "image" | "video") and omitting hardcoded scene counts from posters so full generative video clips can drop into existing URLs as soon as long-form AI video matures.'
      },
      {
        title: '5. Zero-Fixed-Pixel Fluid Embed Architecture (/embed/... + embed.js)',
        detail:
          'Replaced rigid legacy iframe dimensions (width="560" height="315", which overflow 320px viewports under WCAG 1.4.10 Reflow and clip 4:3 editions or expandable chapter drawers) with chromeless prerendered SvelteKit embed routes offering two fluid contracts: Mode 1 Pure Zero-JS CSS (width: 100%; aspect-ratio: 16/9 or 4/3) and Mode 2 Smart Auto-Height (?autoheight=1 + ResizeObserver -> origin-verified postMessage bridge in embed.js).'
      }
    ],
    verificationAndTradeoffs: [
      'Enforcing Single-ISRC Lockstep (enforceIsrcSlideshowLockstep in build-catalog.js) guarantees that identical sound-recording ISRCs appearing on studio albums, compilations, and multi-chapter playlists inherit identical Story Cinema™ editions and timestamps from a single source of truth.',
      'Keeping raw 16:9 cinema plates completely free of baked-in band watermarks, date stamps, or VHS chyrons allows the exact same clean master plate to serve three pipelines simultaneously: widescreen Story Cinema™, deterministic Python 35mm/VHS editions, and inline 1200x675 chapter illustrations inside RaggieSoft Book Reader.',
      'Marking all /embed/... routes with <meta name="robots" content="noindex, follow"> and canonical links back to their parent Song or Playlist URLs prevents duplicate-content index bloat while allowing any external documentation site, blog, or portfolio to embed fluid, keyboard-accessible presentations via Content-Security-Policy: frame-ancestors *.'
    ],
    liveEmbedDemos: [
      {
        id: 'ad-astra-5-chapter-feature',
        label: '5-Chapter Feature (42:09)',
        badge: '16:9 Widescreen • Multi-Chapter Auto-Height',
        aspect: '16 / 9',
        title: 'From Blueprints to the Stars: The U.S.S. Ad Astra Story Cinema™ (Fluid Embed)',
        embedUrl: 'https://music.raggiesoft.com/embed/playlists/ad-astra-evolution?autoheight=1',
        watchUrl: 'https://music.raggiesoft.com/playlists/ad-astra-evolution',
        note:
          'Continuous 5-chapter progressive-rock feature spanning 1986 basement blueprints through the X-1 and X-2 prototypes, the wheelchair-accessible cruiser U.S.S. Ad Astra, and 65,000 fans aboard the flagship U.S.S. Aethelgard. Toggle "Chapters" inside the player to watch Mode 2 ResizeObserver + postMessage expand the host iframe live with zero inner scrollbars.',
        mode1Snippet:
          '<div style="width: 100%; aspect-ratio: 16 / 9; border-radius: 12px; overflow: hidden; background: #050814;">\n  <iframe\n    src="https://music.raggiesoft.com/embed/playlists/ad-astra-evolution"\n    title="From Blueprints to the Stars: The U.S.S. Ad Astra — Story Cinema™"\n    style="width: 100%; height: 100%; border: 0; display: block;"\n    loading="lazy"\n    allow="autoplay; fullscreen; picture-in-picture"\n    allowfullscreen\n  ></iframe>\n</div>',
        mode2Snippet:
          '<div data-rs-story-cinema-wrap style="width: 100%; aspect-ratio: 16 / 9; border-radius: 12px; overflow: hidden; background: #050814;">\n  <iframe\n    src="https://music.raggiesoft.com/embed/playlists/ad-astra-evolution?autoheight=1"\n    title="From Blueprints to the Stars: The U.S.S. Ad Astra — Story Cinema™"\n    style="width: 100%; height: 100%; border: 0; display: block;"\n    loading="lazy"\n    allow="autoplay; fullscreen; picture-in-picture"\n    allowfullscreen\n  ></iframe>\n</div>\n<script async src="https://music.raggiesoft.com/embed.js"></script>'
      },
      {
        id: 'light-up-the-night-1987-vhs',
        label: '1987 4:3 Broadcast VHS & Hallucination Arc',
        badge: '4:3 Telecine Pan & Scan • 0-Token NTSC YCbCr',
        aspect: '4 / 3',
        title: 'Light Up the Night — 1987 4:3 Broadcast VHS Edition (Fluid Embed)',
        embedUrl:
          'https://music.raggiesoft.com/embed/the-stardust-engine/1987-electric-color/light-up-the-night/apex-1987-vhs-4x3?autoheight=1',
        watchUrl:
          'https://music.raggiesoft.com/the-stardust-engine/1987-electric-color/light-up-the-night/apex-1987-vhs-4x3',
        note:
          'Showcases both deterministic Python NTSC YCbCr 3-phase VCR PLAY ▶ + chyron dissolves (0:00 -> 0:04 -> 0:11) AND Human-in-the-Loop hallucination direction (repurposing romantic couple blocking, omitted prescription glasses, and 1987 glam styling into a four-album story arc). Switching from 16:9 to 4:3 reshapes the fluid container cleanly with zero hardcoded pixel width or height.',
        mode1Snippet:
          '<div style="width: 100%; aspect-ratio: 4 / 3; border-radius: 12px; overflow: hidden; background: #050814;">\n  <iframe\n    src="https://music.raggiesoft.com/embed/the-stardust-engine/1987-electric-color/light-up-the-night/apex-1987-vhs-4x3"\n    title="Light Up the Night (1987 4:3 Broadcast VHS) — Story Cinema™"\n    style="width: 100%; height: 100%; border: 0; display: block;"\n    loading="lazy"\n    allow="autoplay; fullscreen; picture-in-picture"\n    allowfullscreen\n  ></iframe>\n</div>',
        mode2Snippet:
          '<div data-rs-story-cinema-wrap style="width: 100%; aspect-ratio: 4 / 3; border-radius: 12px; overflow: hidden; background: #050814;">\n  <iframe\n    src="https://music.raggiesoft.com/embed/the-stardust-engine/1987-electric-color/light-up-the-night/apex-1987-vhs-4x3?autoheight=1"\n    title="Light Up the Night (1987 4:3 Broadcast VHS) — Story Cinema™"\n    style="width: 100%; height: 100%; border: 0; display: block;"\n    loading="lazy"\n    allow="autoplay; fullscreen; picture-in-picture"\n    allowfullscreen\n  ></iframe>\n</div>\n<script async src="https://music.raggiesoft.com/embed.js"></script>'
      },
      {
        id: 'brothers-keeper-1990-35mm',
        label: '1990s Kodak Gold 400 35mm Edition',
        badge: '16:9 35mm Chemical Print • Anchor-Seeded Floorplans',
        aspect: '16 / 9',
        title: 'Brother’s Keeper — 1990s Kodak Gold 400 35mm Film Edition (Fluid Embed)',
        embedUrl:
          'https://music.raggiesoft.com/embed/the-stardust-engine/2008-our-own-frequency/brother-s-keeper/1990-35mm-film?autoheight=1',
        watchUrl:
          'https://music.raggiesoft.com/the-stardust-engine/2008-our-own-frequency/brother-s-keeper/1990-35mm-film',
        note:
          'Pairs anchor-seeded architectural floorplan continuity (Studio A’s honey-walnut upright piano and Aunt Martha’s Progress Street NE kitchen staircase) with deterministic Python Kodak Gold 400 silver-halide grain, warm highlight halation, prefers-reduced-motion compliance, and human-verified WebVTT closed captions.',
        mode1Snippet:
          '<div style="width: 100%; aspect-ratio: 16 / 9; border-radius: 12px; overflow: hidden; background: #050814;">\n  <iframe\n    src="https://music.raggiesoft.com/embed/the-stardust-engine/2008-our-own-frequency/brother-s-keeper/1990-35mm-film"\n    title="Brother’s Keeper (1990s 35mm Film Edition) — Story Cinema™"\n    style="width: 100%; height: 100%; border: 0; display: block;"\n    loading="lazy"\n    allow="autoplay; fullscreen; picture-in-picture"\n    allowfullscreen\n  ></iframe>\n</div>',
        mode2Snippet:
          '<div data-rs-story-cinema-wrap style="width: 100%; aspect-ratio: 16 / 9; border-radius: 12px; overflow: hidden; background: #050814;">\n  <iframe\n    src="https://music.raggiesoft.com/embed/the-stardust-engine/2008-our-own-frequency/brother-s-keeper/1990-35mm-film?autoheight=1"\n    title="Brother’s Keeper (1990s 35mm Film Edition) — Story Cinema™"\n    style="width: 100%; height: 100%; border: 0; display: block;"\n    loading="lazy"\n    allow="autoplay; fullscreen; picture-in-picture"\n    allowfullscreen\n  ></iframe>\n</div>\n<script async src="https://music.raggiesoft.com/embed.js"></script>'
      }
    ],
    deepDiveSections: [
      {
        eyebrow: 'Domain Vocabulary & Information Architecture',
        badge: 'Story Cinema™ Taxonomy',
        heading: 'Official Story Cinema™ Terminology — Defining a Hybrid Visual Medium Beyond "Videos" and "Slideshows"',
        paragraphs: [
          'Because Story Cinema™ sits deliberately between static album artwork and continuous 24fps generative video, neither "music video" nor "slideshow" accurately communicates its capabilities or schema contract. Establishing an explicit, shared product and engineering taxonomy keeps consumer UI copy, JSON manifests, OpenGraph posters, and embed APIs 100% aligned:'
        ],
        bullets: [
          {
            title: '1. Story Cinema™ (The Medium • Common-Law Unregistered Trademark ™)',
            detail:
              'Denotes our choreographed audio-visual theater format combining anchor-seeded keyframe plates, 8 GPU camera motion vectors, live 4:3 telecine pan-and-scan, original studio/live masters, era-authentic optical/tape processing, and millisecond-locked WebVTT sing-along captions. Always styled with ™ (never ®) to reflect common-law brand claim prior to USPTO registration.'
          },
          {
            title: '2. Story Cinema™ Presentation, Multi-Chapter Feature & Behind-the-Scenes Feature',
            detail:
              'A Presentation is a standalone finished visual story choreographed to a single song (storyCinemaApproved: true). A Multi-Chapter Feature is a continuous, gapless multi-song motion picture—such as the 5-chapter, 42-minute U.S.S. Ad Astra rock-opera, full single-night concert albums (Live in Chicago), or the two 10-track Engine Room Records Planetarium shows. By contrast, a Behind-the-Scenes Feature (storyCinemaFormat: "behind-the-scenes", such as the October 14, 1989 Chicago loft shoot of "If You Walked Away") is framed like an archival music documentary—intentionally keeping 35mm dolly cameras, clapperboards, C-stand rigging, playback monitors, label executives, and sidelined bandmates visible inside the frame rather than presenting a finished in-universe broadcast product.'
          },
          {
            title: '3. Chapters & Scenes (Book-Aligned Hierarchy & Scene-Free Forward Compatibility)',
            detail:
              'Inside a multi-song Feature, each track serves as a Chapter and each timed visual cue serves as a Scene—mirroring chapters and illustrated pages in companion RaggieSoft Book Reader novels. Layout A posters and UI badges intentionally omit hardcoded scene counts so full-motion video clips (kind: "video") can replace or mix with keyframe plates inside existing URLs without breaking social cards.'
          },
          {
            title: '4. Editions (track.stageShows • Multi-Cut Period & Perspective Variants)',
            detail:
              'Alternate visual cuts synchronized to the exact same canonical ISRC recording—including 16:9 Widescreen Cinema, 1980s 4:3 Broadcast VHS (3-phase VCR PLAY ▶ + chyron dissolve via emulate-vhs.py), 1990s Kodak Gold 400 35mm Film (emulate-1990s-35mm.py), and dual True Concert vs. Record-Label Promo narrative perspectives—each served at its own static route (/.../[track]/[edition]) with a dedicated 1200x630 OpenGraph poster.'
          },
          {
            title: '5. Cinema Plates & Visual Anchor Sheets (Clean Masters vs. Zero-Token Derivatives)',
            detail:
              'Raw 16:9 high-resolution frames generated from our 26-sheet Visual Production Bible and stored completely free of baked-in logos, date stamps, or chyrons—enabling one clean master plate to feed widescreen Story Cinema™, zero-token Python VHS/35mm print pipelines, and inline novel illustrations simultaneously.'
          },
          {
            title: '6. Stage View, Sliding Artist Bug, Fluid Frame & Auto-Sizing Frame',
            detail:
              'Stage View (?stage=1) is The Listening Room’s full-screen theater featuring a YouTube-style sliding bottom-right artist corner bug (band-logo.png) that glides down when transport controls auto-hide. Fluid Frame (Mode 1 zero-JS CSS width: 100%; aspect-ratio) and Auto-Sizing Frame (Mode 2 ?autoheight=1 + ResizeObserver postMessage via embed.js) are our two zero-fixed-pixel website embed modes replacing rigid width="560" height="315" boxes.'
          }
        ]
      },
      {
        eyebrow: 'Engineering Constraint Analysis',
        badge: 'Why Not Full AI Video Yet?',
        heading: 'Why We Cannot Use Generative AI Video Just Yet — Five Frontier Diffusion Video Bottlenecks',
        paragraphs: [
          'A frequent engineering question is why Story Cinema™ pairs directed high-resolution keyframe plates with programmatic camera vectors instead of generating end-to-end AI music videos directly. Evaluating current diffusion video models against real 4-to-15-minute songs and a 42-minute, 5-chapter progressive-rock feature revealed five hard production blockers today:'
        ],
        bullets: [
          {
            title: '1. Short Temporal Horizons (5–10s Clips vs. 42-Minute Multi-Chapter Arcs)',
            detail:
              'Current generative video models synthesize 4-to-10-second shots. Assembling 80 to 250+ separate clips across a 15-minute suite or 42-minute rock-opera compounds facial, lighting, and architectural drift across every single cut.'
          },
          {
            title: '2. Multi-Era Character & Assistive-Mobility Hardware Breakdowns in Motion',
            detail:
              'Our narratives follow five recurring musicians across four decades (1981–2016) with specific biomechanical invariants: a paraplegic lead guitarist propelling his own rigid-frame titanium manual wheelchair with an unbolted right guitar-side armrest, 4-point deck tie-downs + front-buckling 5-point flight harnesses, and an autistic co-lead with cerebral palsy using his rear push-handles as a rolling walker. In current temporal video diffusion, wheelchair spokes warp, harnesses flip backwards, eyeglasses vanish mid-pan, and extra limbs appear during complex interactions.'
          },
          {
            title: '3. Musical Downbeat, Cutoff & Human-Verified WebVTT Desynchronization',
            detail:
              'Musical storytelling demands millisecond visual precision—hitting exact drum fills, abrupt Main Engine Cutoff silence, and human-verified WebVTT lyric cues—whereas stochastic video clips drift out of phase with master audio.'
          },
          {
            title: '4. Garbled On-Screen Typography, Broadcast Chyrons & Date Stamps',
            detail:
              'Prompting video models for 1987 VCR PLAY ▶ overlays, lower-third broadcast chyrons, or 1990s 35mm quartz date stamps routinely corrupts letterforms, whereas deterministic Python/Pillow composites them pixel-perfectly in milliseconds.'
          },
          {
            title: '5. Token Economics, HTTP 429 Cooldowns & Deliberate Forward Compatibility',
            detail:
              'Full-motion video generation costs orders of magnitude more quota per minute than anchor-seeded keyframe plates, making surgical continuity fixes prohibitive under rolling 429 rate limits. Story Cinema™ ships a cohesive theater experience today while keeping a scene-count-free UI and kind: "image" | "video" manifest schema ready to adopt long-form AI video the day temporal consistency and unit costs cross the production threshold.'
          }
        ]
      },
      {
        eyebrow: 'Human-in-the-Loop Prompt Engineering',
        badge: 'Turning Hallucinations Into Canon',
        heading: 'Editorial Direction Under HTTP 429 Rate Limits — Repurposing Three Model Hallucinations Into Load-Bearing Continuity',
        paragraphs: [
          'During production of the 1987 synth-pop presentations ("Electric Color" and "Light Up the Night"), the image generator entered a rolling HTTP 429 cooling-off period. Rather than burning fresh quota brute-force re-rolling unexpected frames once the cooldown cleared, I audited the outputs as a Human-in-the-Loop director and turned three model hallucinations into a four-album narrative arc at zero regeneration cost:'
        ],
        bullets: [
          {
            title: '1. Romantic Almost-Kiss Blocking Between Siblings ("Light Up the Night", Scene 3)',
            detail:
              'The model posed brother-and-sister vocalists Ryan and Cassidy O’Connell inches apart like a romantic pop couple about to kiss. Instead of discarding the plate, I made it canonical: in 1987 the public did not yet know they were siblings, and their controlling fictional major label (Apex Records) forced "married couple" blocking on set—directly setting up the band’s 1990 live sibling reveal and 1992 label emancipation.'
          },
          {
            title: '2. Omitted Prescription Eyeglasses on Both Lead Musicians',
            detail:
              'Both characters canonically wear prescription glasses, yet the generator omitted them. I canonized that 1987 label stylists confiscated their wire-frames twenty seconds before rolling tape ("pop idols don’t wear glasses"), leaving both musicians squinting nearly blind under studio lights until the label caved on 1989’s sophomore shoot.'
          },
          {
            title: '3. Uncharacteristic 1980s Glam Makeup, Hairspray & Sequins',
            detail:
              'Cassidy canonically dislikes makeup and jewelry, yet the model rendered full 1987 MTV glam styling. Canonizing her reluctant compliance under label pressure gave the band’s self-owned 2011 Starfield Calibration reclamation—prescription glasses back on, Ryan seated in his titanium manual wheelchair, and youngest sister Holly running Mission Control—tenfold visual and emotional payoff.'
          }
        ]
      }
    ],
    visualFigures: [
      {
        badge: '0-Token Python Poster CLI',
        title: 'Scene-Free Layout A Theater & OpenGraph Card (generate-song-og-cards.py)',
        imageUrl: 'https://assets.raggiesoft.com/engine-room-records/playlists/ad-astra-evolution/social-preview.jpg',
        imageAlt:
          '1200x630 Layout A Story Cinema™ Feature poster for From Blueprints to the Stars: U.S.S. Ad Astra showing the X-2 orbital shuttle with its glowing cyan bow ring, top badges without hardcoded scene counts, and bottom-right vector band mark',
        caption:
          'Synthesized deterministically in Python/Pillow at 0 AI tokens—omitting hardcoded scene counts so cards remain valid as Story Cinema™ transitions from keyframe motion to full AI video.',
        expandable: true
      },
      {
        badge: '0-Token NTSC YCbCr Pipeline',
        title: '1987 4:3 Broadcast VHS Emulation — Phase 1 OSD + Chyron (emulate-vhs.py)',
        imageUrl: 'https://assets.raggiesoft.com/raggiesoft-books/images/scenes/stardust-engine/slides-1987-electric-color-vhs/ec87-01-monochrome-blinds-neon-switch-p1-play-chyron.jpg',
        imageAlt:
          '1987 VHS emulated frame from Electric Color showing NTSC chroma bleed, scanlines, top-left VCR PLAY arrow OSD, lower-third cable music-television chyron, and confiscated-glasses wardrobe',
        caption:
          'Derived from clean 16:9 plates via YCbCr chroma subsampling, helical-scan head-switching noise, and automated 3-phase PLAY ▶ / chyron dissolves (0:00 -> 0:04 -> 0:11) at 0 AI credits.',
        expandable: true
      },
      {
        badge: '0-Token Kodak Gold 400 CLI',
        title: '1990s 35mm Chemical Print & Quartz Date Emulation (emulate-1990s-35mm.py)',
        imageUrl: 'https://assets.raggiesoft.com/raggiesoft-books/images/scenes/stardust-engine/slides-1990-brothers-keeper-35mm/bk90-05-closing-basement-moving-first-floor.jpg',
        imageAlt:
          '1991 Kodak Gold 400 35mm emulated frame from Brother’s Keeper showing twin cousins carrying an analog synthesizer up out of the 36-inch basement staircase doorway into Aunt Martha’s honey-oak kitchen while Ryan watches from his manual wheelchair',
        caption:
          'Clean digital cinema plate anchored to our locked farmhouse floorplan sheet and developed locally into a 1990s 35mm print with organic silver-halide grain and warm halation.',
        expandable: true
      }
    ]
  },
  {
    id: 'agentic-multimodal-accessibility',
    shortName: 'CASE-09 • Agentic A11y & QA',
    code: 'CASE-09',
    title: 'Multimodal Agentic Software Engineering — Lived Motor & Neurodivergent Accessibility, Domain Specs & Deterministic Verification Gates',
    organization: 'RaggieSoft Workspace Architecture (21 Web Apps, RaggieSoft Studio & Native Suites)',
    timeframe: '2025 – Present',
    lenses: ['accessibility', 'architecture', 'devops', 'data-etl'],
    problemStatement:
      'Traditional software engineering couples architectural throughput to tens of thousands of daily high-precision mechanical keystrokes—creating cumulative Repetitive Strain Injury (RSI) risk when living with cerebral palsy—while voice-only dictation workarounds fail during autistic situational mutism when speaking is temporarily unavailable. At the same time, unconstrained "vibe coding" agents routinely reintroduce resolved bugs, take literal prompt shortcuts that violate real-world domain boundaries, and emit div-soup ARIA anti-patterns.',
    architecturalSolution:
      'Engineered a Multimodal, Verification-First Agentic Development Workspace governing 21 production web applications, the 8-product RaggieSoft Studio Win32 C++20 / .NET 11 suite, and SwiftUI client apps. Decoupled engineering intent from repetitive syntax keystrokes by pairing concise low-keystroke natural-language text direction (with optional audio input available but never mandatory) against hierarchical workspace specifications (llms/*.txt and .agents/skills/*/SKILL.md)—while enforcing zero-bypass pre-push build, SEO, and code-level WCAG 2.1/2.2 AA & Section 508 web verification gates (jenna-sync.sh, validate-network-seo.mjs, and mandatory human architectural & DOM reviews) so no unverified agent shortcut reaches production.',
    quantifiedImpact: [
      { label: 'Ergonomic Input Model', value: 'Low-Keystroke Text + Optional Voice' },
      { label: 'Persistent Agent Context', value: 'Modular SKILL.md & llms/*.txt' },
      { label: 'Pre-Push Release Safety', value: '100% Deterministic CI/508 Gates' }
    ],
    technologies: [
      'Multimodal Developer Accessibility',
      'Agentic Context Engineering (SKILL.md & llms.txt)',
      'Human-in-the-Loop (HITL) Verification',
      'Code-Level WCAG 2.1/2.2 AA & Section 508 Web',
      'Deterministic Pre-Push CI Gates (jenna-sync.sh)',
      'TypeScript • PHP 8.5 • Win32 C++20 • C#/.NET 11'
    ],
    referenceLinks: [
      { label: 'Inspect CI/CD Verification Gate (/build-team/jenna)', url: '/build-team/jenna' },
      { label: 'Inspect CASE-02: ODU Section 508 Web (/case-studies/odu-section-508-gatekeeper)', url: '/case-studies/odu-section-508-gatekeeper' },
      { label: 'Explore Open AI Skills & Schemas (raggiesoft.dev)', url: 'https://raggiesoft.dev' }
    ],
    ogTitle: 'CASE-09: Multimodal Agentic Accessibility & QA Gates',
    ogDescription:
      'How lived cerebral palsy & situational mutism shaped a low-strain agentic workflow backed by SKILL.md specs and deterministic Section 508 gates.',
    vitalStats: [
      { label: 'Case Identifier', value: 'CASE-09 • Multimodal Agentic Engineering' },
      { label: 'Workspace Footprint', value: '21 Web Apps • 8 Studio IDEs • Native Suites' },
      { label: 'Lived Ergonomics', value: 'CP / RSI Prevention + Situational Mutism', isBadge: true },
      { label: 'Release Bottleneck Rule', value: 'Human + Deterministic Gate Verified', isBadge: true }
    ],
    implementationSteps: [
      {
        title: '1. Multimodal Developer Ergonomics (Cerebral Palsy RSI Prevention & Situational Mutism)',
        detail:
          'Designed daily development around interchangeable, low-strain input rather than single-modality assumptions. Symbol-heavy programming syntax ({}, [], ->, $vars, chorded modifier shortcuts) places disproportionate tendon and joint strain on hands affected by cerebral palsy, making long-term RSI prevention a career-longevity requirement. Conversely, legacy "just dictate code by voice" prescriptions break down whenever autistic situational mutism makes speaking inaccessible—even when fully verbal most of the time. Directing agents via concise, low-keystroke natural-language text (with audio input optional rather than required) offloads ~95% of mechanical syntax typing while keeping 100% of architectural decisions human-authored.'
      },
      {
        title: '2. Hierarchical Domain Memory (< 24 KB llms/*.txt Specs & Task-Scoped SKILL.md Modules)',
        detail:
          'Eliminated repetitive prompt re-typing and stateless agent amnesia by factoring architectural invariants into compact domain knowledge files (llms/*.txt) and lazy-loaded .agents/skills/*/SKILL.md engineering playbooks. When an agent touches any web, CMS, compiler, or desktop repository, a two-sentence instruction automatically inherits strict project contracts for semantic HTML5 (<th scope>, <fieldset>/<legend>, landmarks), WAI-ARIA focus management, zero-database static routing, licensing boundaries, and 100-level read-along teaching comments.'
      },
      {
        title: '3. Catching "Two Doors on One Elevator Shaft" — Human Domain & Architectural Auditing',
        detail:
          'Generative models optimize for literal token satisfaction rather than lived physical or operational reality. During production of an architectural set piece, prompting an image model for "a freight elevator to work alongside the passenger elevator" yielded a single carpeted lobby cab with a passenger door on one side and an industrial freight door bolted onto the back—satisfying every noun in the prompt while violating how real facilities separate public lobbies from shipping/receiving loading docks. Coding agents take the exact same shortcut in software: wiring admin overrides onto public client payloads or slapping role="grid" onto unmounting virtual-scroll <div>s. Mandatory human diff reviews, visual asset inspections, and screen-reader checks catch and re-architect these shortcuts before merge.'
      },
      {
        title: '4. Zero-Bypass Deterministic Compilers, SEO & Section 508 Gates (jenna-sync.sh)',
        detail:
          'Treated verification throughput—not code-generation speed—as the governing engineering constraint. Every push passes through deterministic local compilers and validators (jenna-sync.sh, validate-network-seo.mjs, paige.php, postbuild-routes.mjs, and structural Section 508 / WCAG assertions) that compile TypeScript, Angular, SvelteKit, Astro, Next.js, PHP 8.5, and C++20/.NET targets and exit non-zero (exit 1) on any broken route, invalid OpenGraph length (> 60 / > 155 chars), missing mobile drawer hook, or accessibility regression.'
      }
    ],
    verificationAndTradeoffs: [
      'Aligns lived ergonomic workflow directly with mainstream enterprise software engineering: when Microsoft disclosed rebuilding the Windows 11 Photos Gallery front end using Claude Code and GitHub Copilot agents, their engineering retrospective reached the exact same architectural conclusion—unconstrained agents repeatedly reintroduce fixed bugs unless governed by ~30 reusable skills and automated checks, proving that "the limit on agent-written code is how fast you can verify it."',
      'Automated DOM linters and build scripts catch structural regressions immediately at zero cognitive or motor cost, freeing human attention and keystrokes for the nuanced ~60% of accessibility and systems engineering that machines cannot judge alone: logical keyboard Tab order, Windows Forced-Colors usability, clean domain boundaries, and live JAWS, NVDA, and VoiceOver announcements.'
    ],
    deepDiveSections: [
      {
        eyebrow: 'Inclusive Developer Tooling & Lived Accessibility',
        badge: 'Multimodal Ergonomics',
        heading: 'Why Single-Modality Developer Workflows Fail — Designing for Both Motor Longevity and Neurodivergent Communication',
        paragraphs: [
          'Discussions around AI coding agents often collapse into false binaries ("hand-typing every semicolon vs. blind vibe coding"), overlooking how profoundly agentic workflows expand physical and neurodivergent accessibility for working software engineers when paired with strong architectural fundamentals:'
        ],
        bullets: [
          {
            title: '1. Decoupling Engineering Judgment from Fine-Motor Keystroke Wear (Cerebral Palsy & RSI)',
            detail:
              'With cerebral palsy, muscle tone and compensatory finger/wrist mechanics multiply the physical cost of repetitive symbol chord sequences across multi-hour coding sessions. Shifting high-volume boilerplate typing (HTML/ARIA attributes, TypeScript interfaces, C++20 headers, test fixtures, and multi-file refactors) onto a coding agent preserves hand and tendon health for decades of sustainable W-2 engineering.'
          },
          {
            title: '2. Avoiding the "Voice-Only Accommodation Trap" (Autism & Situational Mutism)',
            detail:
              'Many accessibility guides assume developers seeking low-keystroke workflows can simply switch to continuous voice dictation. In practice, autistic situational mutism can make spoken dictation temporarily impossible even for verbal engineers—and dictating raw punctuation symbol-by-symbol is cognitively exhausting. Context-rich workspace specs (SKILL.md + llms/*.txt) let a 15-word typed sentence—or a single-click structured prompt—carry 500 lines of architectural precision with zero speech required.'
          },
          {
            title: '3. Lived Disability Experience as an Anti-Hallucination Advantage in Web Accessibility',
            detail:
              'Coding agents trained on public web corpora routinely reproduce the public web’s worst accessibility bugs—clickable <div>s, broken modal focus traps, missing forced-colors borders, and unlabeled WebGL/Canvas surfaces. Approaching WCAG 2.1/2.2 AA and Revised Section 508 web compliance from both lived disability experience and three years of institutional HTML5/CSS auditing at Old Dominion University turns human code review into a high-signal accessibility firewall.'
          }
        ]
      },
      {
        eyebrow: 'Enterprise Agentic Architecture',
        badge: 'Spec + Gate Discipline',
        heading: 'Unconstrained "Vibe Coding" vs. Verification-First Agentic Engineering',
        paragraphs: [
          'As enterprise teams adopt GitHub Copilot, Claude Code, and workspace agents across production codebases, the differentiator between fragile AI prototypes and maintainable production systems is deterministic verification architecture:'
        ],
        bullets: [
          {
            title: '1. Stateless Regression Loops vs. Versioned Workspace Skills',
            detail:
              'Without persistent domain specs, a fresh agent session fixing Feature B routinely breaks an invariant established three weeks earlier in Feature A. Encoding non-negotiable architectural contracts inside version-controlled SKILL.md modules and llms/*.txt specifications keeps every session aligned before a single line of code is proposed.'
          },
          {
            title: '2. Literal Prompt Shortcuts vs. Domain Boundary Separation',
            detail:
              'Just as an unsupervised image model will bolt a freight elevator door onto the back of a lobby passenger elevator cab instead of creating a shipping/receiving loading dock, an unsupervised coding agent will couple admin logic, storage paths, or UI concerns onto the nearest convenient component unless a human engineer enforces clean separation of concerns.'
          },
          {
            title: '3. Hard Pre-Push Compilers Over Optimistic Spot-Checks',
            detail:
              'Every repository in this workspace enforces machine-verified invariants—strict TypeScript compilation, pre-rendered route OpenGraph length checks (title <= 60, description <= 155), single-hamburger mobile navigation hooks (#header-navigation-panel), genuine HTTP 404 boundaries, and 100-level teaching comments—ensuring velocity never outpaces verification.'
          }
        ]
      }
    ],
    visualFiguresEyebrow: 'Human-in-the-Loop Architectural Audit • Literal Prompt Shortcut vs. Real-World Domain Separation',
    visualFiguresHeading: 'Visual Proof: Catching the "Two Doors on One Elevator Shaft" AI Shortcut',
    visualFigures: [
      {
        badge: '1 • Rejected AI Shortcut (Before)',
        title: 'Two Doors on One Shaft — Gold Passenger Door & Industrial Freight Door Colliding in the Same Concrete Core',
        imageUrl: 'https://assets.raggiesoft.com/portfolio/images/case-studies/case-09-rejected-dual-door-elevator-shaft.jpg',
        imageAlt:
          'Rejected 16:9 architectural render of the carpeted public lobby showing a gold-plated passenger elevator door on the front face of the concrete hoistway core AND a heavy steel vertical bi-parting freight elevator door with pull-strap and wooden dolly cut directly into the 90-degree right side wall of that exact same elevator shaft',
        caption:
          'Prompted for "a freight elevator to work alongside the passenger elevator," the model placed the gold passenger doors on the front face of the concrete cube and bolted the industrial freight doors + platform dolly onto the 90-degree right wall of the exact same hoistway shaft right on the public lobby carpet—a physical impossibility caught immediately during human visual review.',
        expandable: true
      },
      {
        badge: '2 • Human Review Fix (Public Zone)',
        title: 'Cleaned Public Passenger Lobby with Explicit SERVICE ONLY Threshold Doors',
        imageUrl: 'https://assets.raggiesoft.com/raggiesoft-backstage/images/scenes/milepost-124-ground-breeze-blocks-and-gold-elevator.jpg',
        imageAlt:
          'Corrected 16:9 architectural render of the carpeted public ground-floor lobby showing a single gold-plated passenger elevator next to the escalators while the right-hand corridor now terminates cleanly at closed grey steel SERVICE ONLY double doors',
        caption:
          'During mandatory read_file human verification, I rejected the shared-core shortcut, instructed the agent to delete the freight door from the public lobby core, and established an explicit SERVICE ONLY double-door boundary down the right corridor.',
        expandable: true
      },
      {
        badge: '3 • Separated Back-of-House Zone',
        title: 'Dedicated Shipping & Receiving Loading Dock with Independent Freight Hoistway',
        imageUrl: 'https://assets.raggiesoft.com/raggiesoft-backstage/images/scenes/milepost-124-peelle-vertical-freight-bay.jpg',
        imageAlt:
          'Corrected 16:9 architectural render of a dedicated concrete-slab shipping and receiving loading dock behind the service doors featuring overhead roll-up truck doors, shrink-wrapped pallets, a mechanical platform scale, and its own vertical bi-parting freight elevator',
        caption:
          'Placed the vertical bi-parting freight elevator inside its own concrete-slab shipping and receiving loading dock with roll-up truck bays and pallet staging—enforcing real-world physical and operational separation of concerns.',
        expandable: true
      }
    ]
  }
] as const;
