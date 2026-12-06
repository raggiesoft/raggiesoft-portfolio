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
 *    through `CASE-07`)—concrete problem-to-solution engineering studies across
 *    municipal operations, public higher-education LMS migration, native desktop
 *    suites, accessible HTML5 `<canvas>` interfaces, zero-database infrastructure,
 *    Win32 C++20 compiler tooling, and end-to-end Collector DVD-ROM / `msi.dll`
 *    Install-on-Demand dogfooding.
 *
 *    This dataset drives:
 *      - **Home Dossier (`/`)**: Summary cards for quick recruiter scanning.
 *      - **Section Landing Page (`/case-studies`)**: Dedicated 7-study overview
 *        with Role-Lens filtering.
 *      - **Individual Deep-Dive Pages (`/case-studies/:id`)**: Full step-by-step
 *        implementation breakdowns, verification strategies, and architectural
 *        trade-offs!
 * =============================================================================
 */

import type { ArchitecturalCaseStudy } from './portfolio.types.ts';

/**
 * Seven deep-dive Engineering, Desktop & Section 508 Web Case Studies.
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
    id: 'raggiesoft-installer-studio',
    shortName: 'CASE-06 • RaggieSoft Studio',
    code: 'CASE-06',
    title: 'RaggieSoft Studio — Native Win32 C++20 Packaging, MPL-2.0 Prism/Capsule & Automated VPAT 2.5',
    organization: 'Enterprise Software Packaging & Accessibility Platform (raggiesoftstudio.com)',
    timeframe: '2026 – Present',
    lenses: ['architecture', 'accessibility', 'devops'],
    problemStatement:
      'Authoring enterprise Windows Installer packages and offline F1 documentation traditionally forces teams to choose between multi-thousand-dollar legacy desktop suites, runtime-heavy bootstrapper stubs, or retired 1990s compilers—while binary project formats resist Git diffs, screen-reader accessibility, and automated Section 508 VPAT verification.',
    architecturalSolution:
      'Engineered RaggieSoft Studio (raggiesoftstudio.com & raggiesoft.dev), led by our shipped flagship RaggieSoft Installer Studio (Open Technical Preview) in zero-dependency static /MT Win32 C++20 across x64 and ARM64: 12-view InstallerStudio.exe IDE, instbuild.exe .rsip/.rsis compiler, C ABI [CustomUI] plugin SDK (RaggieSoftSetupUiSdk.h) with High-Contrast fallback, SDDL-hardened Package Cache & advertised-safe .MSP servicing, RsscMsiCa.dll custom actions, open-source MPL-2.0 RaggieSoft Prism (msiprism.exe) & RaggieSoft Capsule (rswsfx.exe), 20-chapter offline RaggieSoftHelp.exe F1 viewer, offline NIST P-256 ECDSA licensing via bcrypt.dll, automated HTML5 VPAT 2.5 emission (--emit-vpat), and MIT-licensed RaggieScript (.rssc) on raggiesoft.dev—anchoring a 10-product ecosystem.',
    quantifiedImpact: [
      { label: 'Shipped Flagship', value: 'Installer Studio (Open Preview)' },
      { label: 'Native Outputs', value: 'x64/ARM64 MSI • Setup.exe • F1 Help' },
      { label: 'Compliance & OSS', value: 'HTML5 VPAT 2.5 • MPL-2.0 Prism/Capsule' }
    ],
    technologies: ['Native Win32 C++20 (/MT)', 'Windows Installer SQL (msiquery.h)', 'C ABI Plugin SDK & SDDL DACLs', 'MPL-2.0 Prism & Capsule', 'RaggieScript (.rssc Bytecode VM & LSP)', 'NIST P-256 ECDSA (bcrypt.dll)', 'HTML5 VPAT 2.5 (--emit-vpat)'],
    referenceLinks: [
      { label: 'RaggieSoft Studio Explainer (/raggiesoft-studio)', url: '/raggiesoft-studio' },
      { label: 'Visit RaggieSoft Studio (raggiesoftstudio.com)', url: 'https://raggiesoftstudio.com' },
      { label: 'Visit Open-Source Hub (raggiesoft.dev)', url: 'https://raggiesoft.dev' }
    ],
    ogTitle: 'CASE-06: RaggieSoft Studio — C++20, VPAT 2.5 & RaggieScript',
    ogDescription:
      'Native Win32 C++20 Installer Studio (Open Technical Preview), MPL-2.0 Prism & Capsule, RaggieScript, and automated HTML5 VPAT 2.5 conformance.',
    vitalStats: [
      { label: 'Case Identifier', value: 'CASE-06 • RaggieSoft Studio Platform' },
      { label: 'Suite Portals', value: 'raggiesoftstudio.com • raggiesoft.dev' },
      { label: 'Shipped Flagship', value: 'Installer Studio (Open Technical Preview)', isBadge: true },
      { label: 'Governance', value: 'Common Paper SLA v1.1 + MPL-2.0 + MIT', isBadge: true }
    ],
    implementationSteps: [
      {
        title: '1. Comment-Preserving Plain-Text ASTs (.rsip, .rsis, .rsii) & CC BY 4.0 Schemas',
        detail:
          'Designed Git-diffable project grammars backed by lossless line-token ASTs and a shared header-only C++20 2D WYSIWYG canvas designer (RaggieSoftVisualCanvas.hpp), while constexpr schema tables emit CC BY 4.0 EBNF/JSON schemas, llms.txt, and SKILL.md agent specs.'
      },
      {
        title: '2. Direct Windows SDK SQL, Azure Artifact Signing & MPL-2.0 Prism/Capsule',
        detail:
          'Calls MsiOpenDatabaseW, MsiDatabaseOpenViewW, FCICreate, and bcrypt.dll ECDSA P-256 directly from static /MT C++20 to build signed x64/ARM64 .msi/.msm/.mst/.msp packages, offline .rswlic licenses, RaggieSoft Prism (msiprism.exe), and RaggieSoft Capsule (rswsfx.exe).'
      },
      {
        title: '3. 20-Chapter Offline F1 Help Bundle (RaggieSoftHelp.exe) & Dogfooded Architecture',
        detail:
          'Wired context-sensitive F1 documentation across InstallerStudio.exe, msiprism.exe, rswsfx.exe, and DialogSampler.exe with zero outbound network requests—dogfooding our offline Help viewer engine ahead of standalone Help Studio release.'
      },
      {
        title: '4. RaggieScript (.rssc) Multi-Target SDK, Accessible SetupWizard & VPAT 2.5 Reports',
        detail:
          'Built a gradually typed scripting & declarative Per-Monitor V2 DPI Wizard UI language compiling to RSWBC2 stack bytecode, paired with accessible Aero/Fluent/Classic SetupWizard.exe dialogs and compile-time HTML5 VPAT 2.5 report generation (--emit-vpat).'
      }
    ],
    verificationAndTradeoffs: [
      'Calling stock System32 APIs (msi.dll, cabinet.dll, Msftedit.dll, gdiplus.dll) from static /MT C++20 eliminates multi-hundred-megabyte runtime prerequisites on customer machines while guaranteeing instant cold start across x64 and ARM64.',
      'Pairing Common Paper SLA v1.1 commercial governance (including a $0 Community tier at v1.0 GA for solo devs, OSS, schools, non-profits, and small teams < 5 devs & < $1M revenue) with MPL-2.0 Prism/Capsule utilities and never paywalling WCAG 2.2 AA runtime accessibility keeps enterprise procurement clean and open standards accessible.'
    ]
  },
  {
    id: 'runebreaker-collector-delivery',
    shortName: 'CASE-07 • Runebreaker Dogfood',
    code: 'CASE-07',
    title: 'Runebreaker — Multi-Runtime Studio Dogfooding, msi.dll Install-on-Demand & Collector DVD-ROM Mastering',
    organization: 'RaggieSoft Home Flagship Title (Dogfooding Installer, Showcase & Help Studio)',
    timeframe: '2026 – Present',
    lenses: ['architecture', 'accessibility', 'devops'],
    problemStatement:
      'Because RaggieSoft Studio’s own compilers are zero-dependency static /MT Win32 C++20 binaries, packaging Studio alone would never stress-test external runtime prerequisite detection (.NET Desktop Runtime + Visual C++ Redistributable), .MSM Merge Module linking, progressive on-demand MSI feature streaming, or multi-disc Collector’s Edition media authoring.',
    architecturalSolution:
      'Engineered Runebreaker: The Grand Decree—our flagship 60 FPS 2D action-platformer in framework-dependent C# / .NET 11 bridged via P/Invoke to a dynamic /MD C++20 audio engine DLL (.MSM Merge Module)—specifically to battle-test RaggieSoft Installer Studio, Showcase Studio, and Help Studio end-to-end. Installs only the title hub and Act I upfront, invokes msi.dll (MsiConfigureFeatureW) during stage transitions to unpack Act II/III seamlessly on demand, drives all 5 setup/DLC/.MSP patch workflows from one C++20 [CustomUI] plugin, launches from a CPU-aware Showcase Studio DVD-ROM autorun.exe menu with offline Help Studio F1 docs, and masters ISO-9660/UDF DVD-ROM + Sony/Philips Red Book CD-DA images.',
    quantifiedImpact: [
      { label: 'Dogfooded Toolchain', value: 'Installer • Showcase • Help Studio' },
      { label: 'Progressive Delivery', value: 'msi.dll Live Install-on-Demand' },
      { label: 'Collector Mastering', value: 'UDF DVD-ROM + Red Book CD-DA' }
    ],
    technologies: ['C# / .NET 11 (60 FPS + XInput)', 'Win32 C++20 (/MD .MSM & /MT CustomUI)', 'Windows Installer (MsiConfigureFeatureW & .MSP)', 'Showcase Studio (autorun.exe)', 'Help Studio (Offline F1)', 'IMAPI2FS UDF ISO & Red Book CD-DA', 'WCAG High-Contrast Parity'],
    referenceLinks: [
      { label: 'Inspect RaggieSoft Studio Architecture (/raggiesoft-studio)', url: '/raggiesoft-studio' },
      { label: 'Inspect CASE-06: Installer Studio (/case-studies/raggiesoft-installer-studio)', url: '/case-studies/raggiesoft-installer-studio' },
      { label: 'Listen to 1992 Soundtrack (music.raggiesoft.com)', url: 'https://music.raggiesoft.com/mana-canvas/1992-runebreaker-ost' },
      { label: 'Read Companion Novel (books.raggiesoft.com)', url: 'https://books.raggiesoft.com/runebreaker' }
    ],
    ogTitle: 'CASE-07: Runebreaker Dogfooding & On-Demand MSI',
    ogDescription:
      'How Runebreaker (.NET 11 + C++20 .MSM) battle-tests Installer, Showcase & Help Studio via msi.dll Install-on-Demand, DVD-ROM autorun & Red Book CD-DA.',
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
          'Paired a framework-dependent C# / .NET 11 game executable (Runebreaker.exe across win-x64 and win-arm64 with XInput controller + keyboard/High-Contrast support) with a dynamic /MD C++20 native sound DLL (RunebreakerAudio.dll packaged inside a .MSM Merge Module) so Installer Studio verifies and chains both .NET and Visual C++ runtime prerequisites on clean machines.'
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
        title: '4. Showcase Studio Collector DVD-ROM Launcher, Help Studio Docs & Two-Disc Mastering',
        detail:
          'Compiled a universal CPU-aware DVD-ROM autorun.exe front-door with Showcase Studio (switching live from Install to Play + Repair/Modify/Remove alongside a 23-track synced-lyric Jukebox), wired Help Studio player documentation, and automated Disc 1 ISO-9660/Joliet/UDF DVD-ROM creation (Windows IMAPI2FS) plus Disc 2 Sony/Philips Red Book Audio CD (2,352-byte PCM sectors + CUE/CD-TEXT/ISRC).'
      }
    ],
    verificationAndTradeoffs: [
      'Dogfooding our commercial packaging, showcase, and help compilers with a real multi-runtime game caught subtle real-world edge cases—such as UAC-disabled standard-user detection, locked host directories for expansion add-ons, and zero-UAC on-demand feature transitions via %ProgramData%\\Package Cache—before external B2B customers ever encounter them.',
      'Using monitor-native borderless windows instead of legacy ChangeDisplaySettings display-mode switches preserves crisp nearest-neighbor 16-bit pixel scaling while keeping Windows 11 Secure Desktop UAC dialogs, Alt+Tab, and screen-reader focus completely flicker-free.'
    ]
  }
] as const;
