/**
 * =============================================================================
 * File: src/app/data/studio-explainer.data.ts
 * Application: Michael P. Ragsdale — Engineering & Section 508 Portfolio
 * Domain: https://michaelpragsdale.com/raggiesoft-studio
 * License: MIT License (Portfolio Source Code)
 * =============================================================================
 * READ-ALONG TEACHING OVERVIEW (100-Level TypeScript & Architecture Guide):
 *
 * 1. What is this file, and why does it exist?
 *    When an engineering manager, CTO, InfoSec reviewer, or recruiter visits
 *    `https://michaelpragsdale.com`, they want a clear, authoritative single-page
 *    architectural explainer answering:
 *      - What is **RaggieSoft Studio** (`https://raggiesoftstudio.com`)?
 *      - Which flagship product ships today (**RaggieSoft Installer Studio —
 *        Open Technical Preview**), and how is it built (`cl.exe /MT` Win32
 *        C++20 across `x64` & `ARM64`, zero external runtime dependencies)?
 *      - How do compile-time WCAG 2.2 AA / Revised Section 508 VPAT 2.5 emission
 *        (`--emit-vpat`), **RaggieSoft Prism** (`msiprism.exe`, MPL-2.0), and
 *        **RaggieSoft Capsule** (`rswsfx.exe`, MPL-2.0) work together?
 *      - How does the 3-Pillar 8-Tool B2B roadmap connect with `raggiesoft.dev`
 *        (open-source compilers & specs) and `raggiesoft.com` (consumer apps
 *        dogfooding the toolchain in production)?
 *
 * 2. How is this dataset consumed?
 *    - `portfolio.data.ts` re-exports `STUDIO_EXPLAINER` and registers
 *      `routePath: 'raggiesoft-studio'` in `PORTFOLIO_STATIC_ROUTES` so
 *      `scripts/postbuild-routes.mjs` pre-renders `dist/.../raggiesoft-studio/index.html`
 *      with dedicated OpenGraph, Twitter Card, canonical URL, and `sitemap.xml` tags.
 *    - `app.component.ts` & `app.component.html` render both the compact
 *      spotlight card on `/` AND the full `/raggiesoft-studio` architectural hub!
 * =============================================================================
 */

import type {
  ReferenceLinkItem,
  TitledDetailItem,
  VitalStatItem
} from './portfolio.types.ts';

/**
 * TypeScript blueprint for each of the 3 Operational Pillars in RaggieSoft Studio.
 */
export interface StudioExplainerPillar {
  readonly pillarCode: string;
  readonly title: string;
  readonly executiveOutcome: string;
  readonly tools: readonly {
    readonly name: string;
    readonly statusBadge: string;
    readonly cliAndSchema: string;
    readonly summary: string;
    readonly studioUrl: string;
  }[];
}

/**
 * TypeScript blueprint for the complete `/raggiesoft-studio` architectural explainer.
 */
export interface StudioExplainerData {
  readonly routePath: string;
  readonly ogTitle: string;
  readonly ogDescription: string;
  readonly ogImageUrl: string;
  readonly ogImageAlt: string;
  readonly eyebrow: string;
  readonly heading: string;
  readonly subtitle: string;
  readonly executiveQuote: string;
  readonly overviewParagraphs: readonly string[];
  readonly homeSpotlightBullets: readonly string[];
  readonly vitalStats: readonly VitalStatItem[];
  readonly flagshipCapabilities: readonly TitledDetailItem[];
  readonly openSourceCompanions: readonly TitledDetailItem[];
  readonly pillars: readonly StudioExplainerPillar[];
  readonly licensingAndGovernance: readonly TitledDetailItem[];
  readonly ecosystemLinks: readonly ReferenceLinkItem[];
}

/**
 * Canonical read-only specification for `/raggiesoft-studio` on `michaelpragsdale.com`.
 */
export const STUDIO_EXPLAINER: StudioExplainerData = {
  routePath: 'raggiesoft-studio',
  ogTitle: 'RaggieSoft Studio Architecture | Michael P. Ragsdale',
  ogDescription:
    'Inside RaggieSoft Studio: native Win32 C++20 packaging, WCAG 2.2 AA VPAT 2.5 compilers, MPL-2.0 Prism & Capsule, and the 8-tool enterprise roadmap.',
  ogImageUrl:
    'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-raggiesoft-studio-suite.jpg',
  ogImageAlt:
    'RaggieSoft Studio Enterprise Software Packaging & Accessibility Platform — Architected by Michael P. Ragsdale',
  eyebrow: 'Flagship Systems & Section 508 Engineering Platform • raggiesoftstudio.com',
  heading: 'RaggieSoft Studio — Enterprise Software Delivery & Accessibility Platform',
  subtitle:
    'Zero-Dependency Native Win32 C++20 Packaging, Automated Section 508 / WCAG 2.2 AA VPAT 2.5 Conformance, and Air-Gap-Ready Developer Toolchains',
  executiveQuote:
    '“Release engineering and Section 508 accessibility should never be disconnected afterthoughts. RaggieSoft Studio compiles human-readable, Git-diffable manifests directly into native x64/ARM64 Windows deliverables—and verifies keyboard, screen-reader, High-Contrast, and VPAT 2.5 conformance at build time.”',
  overviewParagraphs: [
    'RaggieSoft Studio (https://raggiesoftstudio.com) is an independent enterprise software delivery and digital accessibility platform founded and architected in Norfolk, Virginia by Michael P. Ragsdale. Rather than forcing release teams to maintain opaque binary project files, gigabyte-scale runtime prerequisites, or cloud-tethered build agents, every Studio compiler is engineered from first principles in static /MT Win32 C++20 and modern .NET—operating 100% offline inside air-gapped corporate, university, and public-sector networks.',
    'Today, our flagship product—RaggieSoft Installer Studio (Open Technical Preview)—ships as Microsoft Azure Artifact Signed Windows 11 x64 and ARM64 binaries, accompanied by a 20-chapter offline F1 Help bundle, two open-source MPL-2.0 companion utilities (RaggieSoft Prism and RaggieSoft Capsule), and automated HTML5 ITI VPAT 2.5 report generation (--emit-vpat). Seven sibling enterprise Studio modules and two free MIT creator IDEs share the same plain-text AST, Per-Monitor V2 DPI UI engine, and zero-telemetry design.'
  ],
  homeSpotlightBullets: [
    'Shipped Flagship Today — RaggieSoft Installer Studio (Open Technical Preview): Native static /MT Win32 C++20 IDE (InstallerStudio.exe) and headless CI compiler (instbuild.exe) building x64 & ARM64 .msi, .msm, .mst, .msp, and Universal Web/Offline Setup.exe packages.',
    'C ABI [CustomUI] Plugin Host & SDDL-Hardened Servicing: Exposes a zero-dependency C99/C++20 setup UI plugin ABI (RaggieSoftSetupUiSdk.h) with automatic High-Contrast WCAG fallback and /qn silent bypass, plus SDDL-hardened %ProgramData%\\Package Cache staging and advertised-safe .MSP delta patching.',
    'Compile-Time VPAT 2.5 & Open-Source Companions: Emits procurement-ready HTML5 ITI VPAT 2.5 reports (--emit-vpat) alongside MPL-2.0 RaggieSoft Prism (msiprism.exe) & Capsule (rswsfx.exe) and MIT-licensed RaggieScript (.rssc) on raggiesoft.dev.'
  ],
  vitalStats: [
    { label: 'Enterprise Portal', value: 'raggiesoftstudio.com' },
    { label: 'Shipped Flagship', value: 'Installer Studio (Open Technical Preview)', isBadge: true },
    { label: 'Native Runtime Engine', value: 'Static /MT Win32 C++20 (x64 & ARM64)' },
    { label: 'Code Signing', value: 'Microsoft Azure Artifact Signing' },
    { label: 'Compliance Output', value: 'HTML5 ITI VPAT 2.5 (WCAG 2.2 AA / 508)', isBadge: true },
    { label: 'B2B Software License', value: 'Common Paper SLA v1.1 (+ REDIST)' },
    { label: 'OSS Companions', value: 'MPL-2.0 (Prism/Capsule) • MIT (RaggieScript)' }
  ],
  flagshipCapabilities: [
    {
      title: 'Deterministic Plain-Text Manifests (.rsip, .rsis, .rsii) & Lossless AST',
      detail:
        'Replaces fragile binary installer databases with clean, comment-preserving INI-style project manifests designed for Git pull-request code review, CI/CD automation, and AI coding agents (/schemas/v1/*, /llms-full.txt).'
    },
    {
      title: 'Direct System32 MSI SQL, SDDL-Hardened Package Cache & Advertised-Safe .MSP Servicing',
      detail:
        'Invokes native Windows SDK APIs (msi.dll, cabinet.dll, bcrypt.dll, SDDL DACLs) from static /MT C++20 to emit x64, ARM64, and Universal Setup.exe packages—staging %ProgramData%\\Package Cache with non-inheriting Admin/SYSTEM write ACLs (preventing LPE/TOCTOU tampering while enabling zero-UAC on-demand features) and local-only .MSP delta updates.'
    },
    {
      title: 'C ABI [CustomUI] Plugin Host SDK (RaggieSoftSetupUiSdk.h) & Automated VPAT 2.5',
      detail:
        'Provides a forward-compatible C ABI (RswCustomUiMain) so C++20, .NET 11 NativeAOT, or Rust DLLs can drive 60 FPS custom setup UIs at 0.0s launch while SetupWizard.exe brokers background UAC/MSI telemetry, bypasses plugins under /s & /qn, falls back to the WCAG 2.2 AA host wizard in High Contrast, and emits HTML5 VPAT 2.5 reports (--emit-vpat).'
    },
    {
      title: '20-Chapter Offline F1 Documentation Viewer (RaggieSoftHelp.exe)',
      detail:
        'Bundles a zero-network offline HTML5 documentation pack wired directly to F1 context keys across InstallerStudio.exe, msiprism.exe, rswsfx.exe, and DialogSampler.exe.'
    }
  ],
  openSourceCompanions: [
    {
      title: 'RaggieSoft Prism (msiprism.exe — MPL-2.0 Open Source)',
      detail:
        'Standalone 64-bit Windows Installer table inspector, live SQL DDL/DML query console, Summary Information editor, binary stream extractor, and ICE03/ICE21/ICE61/ICE80 validator.'
    },
    {
      title: 'RaggieSoft Capsule (rswsfx.exe — MPL-2.0 Open Source)',
      detail:
        'High-ratio LZMS self-extracting archive compiler featuring SHA-256 payload integrity verification, silent enterprise extraction flags, and accessible progress UI.'
    },
    {
      title: 'RaggieScript (.rssc — MIT Open Source on raggiesoft.dev)',
      detail:
        'Gradually typed, sandboxed domain-specific language compiling to RSWBC2 stack bytecode for custom installer wizard pages, MsiProcessMessage custom actions (RsscMsiCa.dll), and unit-tested setup logic.'
    },
    {
      title: 'CC BY 4.0 Open Grammars, JSON Schemas & AI Agent Specs',
      detail:
        'Publishes formal EBNF grammars, JSON AST/diagnostic schemas (/schemas/v1/*), /llms.txt, /llms-full.txt, and /SKILL.md openly under CC BY 4.0 so teams are never locked into opaque formats.'
    }
  ],
  pillars: [
    {
      pillarCode: 'PILLAR 01 • SOFTWARE DELIVERY & DESKTOP PACKAGING',
      title: 'Deterministic Native Packaging, Suite Bootstrappers & Branded Launchers',
      executiveOutcome:
        'Ship signed x64 and ARM64 Windows software from Git-diffable manifests with zero runtime bloat.',
      tools: [
        {
          name: 'RaggieSoft Installer Studio',
          statusBadge: 'Available Now • Open Technical Preview',
          cliAndSchema: 'instbuild.exe • .rsip / .rsis',
          summary:
            'Flagship Windows 11 x64 & ARM64 MSI, MSM, MST, MSP, and Universal Web/Offline Setup.exe IDE and headless CI compiler with --emit-vpat.',
          studioUrl: 'https://raggiesoftstudio.com/installer-studio'
        },
        {
          name: 'RaggieSoft Launcher Studio',
          statusBadge: 'In Active Development',
          cliAndSchema: 'rslbuild.exe • .rslp',
          summary:
            'Enterprise application suite updater, Ed25519/ECDSA manifest verifier, and accessible desktop hub builder.',
          studioUrl: 'https://raggiesoftstudio.com/launcher-studio'
        },
        {
          name: 'RaggieSoft Showcase Studio',
          statusBadge: 'In Active Development',
          cliAndSchema: 'rssbuild.exe • .rssp',
          summary:
            'Zero-dependency Win32 C++20 universal x64/ARM64 Collector DVD-ROM autorun.exe launcher, suite front-door, kiosk menu, and bespoke _support\\ media compiler (dogfooded by Runebreaker).',
          studioUrl: 'https://raggiesoftstudio.com/showcase-studio'
        }
      ]
    },
    {
      pillarCode: 'PILLAR 02 • ACCESSIBILITY & SPECIFICATION CONFORMANCE',
      title: 'Shift-Left Source-Code WCAG 2.2 AA & Section 508 Engineering',
      executiveOutcome:
        'Catch accessibility defects in source code and compile audit-ready Section 508 deliverables.',
      tools: [
        {
          name: 'RaggieSoft Accessibility Studio',
          statusBadge: 'In Active Development',
          cliAndSchema: 'rsa11y.exe • SARIF 2.1.0',
          summary:
            'Offline source-level HTML/JSX/Angular/Svelte/Razor WCAG 2.2 AA & Section 508 workstation IDE and CI gate (301 target of a11y.raggiesoft.com).',
          studioUrl: 'https://raggiesoftstudio.com/accessibility-studio'
        },
        {
          name: 'RaggieSoft Document Studio',
          statusBadge: 'In Active Development',
          cliAndSchema: 'rsdoc.exe • .rsdp',
          summary:
            'Deterministic Markdown-to-structured print and accessible HTML5 specification compiler with automated heading and table verification.',
          studioUrl: 'https://raggiesoftstudio.com/document-studio'
        }
      ]
    },
    {
      pillarCode: 'PILLAR 03 • ENTERPRISE ENABLEMENT, HELP & LOCALIZATION',
      title: 'Accessible Workforce Enablement, Offline F1 Help & String Localization',
      executiveOutcome:
        'Deliver air-gapped F1 help packs, WebVTT-captioned training modules, and localized UI catalogs from plain text.',
      tools: [
        {
          name: 'RaggieSoft Help Studio',
          statusBadge: 'In Active Development',
          cliAndSchema: 'rshbuild.exe • .rshp',
          summary:
            'Legacy .CHM/.HLP importer, Named-Pipe offline F1 viewer compiler (dogfooded inside Installer Studio today), and static Reference Portal generator.',
          studioUrl: 'https://raggiesoftstudio.com/help-studio'
        },
        {
          name: 'RaggieSoft Training Studio',
          statusBadge: 'In Active Development',
          cliAndSchema: 'rstbuild.exe • .rstp',
          summary:
            'Plain-text Markdown + WebVTT compiler producing WCAG 2.2 AA interactive HTML5 training packages for enterprise LMS deployments.',
          studioUrl: 'https://raggiesoftstudio.com/training-studio'
        },
        {
          name: 'RaggieSoft Localization Studio',
          statusBadge: 'In Active Development',
          cliAndSchema: 'rsloc.exe • .rslc / XLIFF 2.1',
          summary:
            ' Deterministic string table, XLIFF 2.1, and MSI .mst language-transform localization workbench with pseudo-locale layout overflow checks.',
          studioUrl: 'https://raggiesoftstudio.com/localization-studio'
        }
      ]
    }
  ],
  licensingAndGovernance: [
    {
      title: 'Common Paper Software License Agreement v1.1 (8 B2B Studio Products)',
      detail:
        'Standardizes enterprise procurement on the industry-trusted Common Paper SLA v1.1 (Virginia law). Open Technical Preview (0.x) is free for non-production workstation, InfoSec sandbox, and test CI branch evaluation across organizations of any size.'
    },
    {
      title: 'Planned v1.0 GA Organization-Scaled Editions & Perpetual Fallback',
      detail:
        'Community Edition ($0 for individuals, OSI open-source, schools, 501(c)(3) non-profits, and teams < 5 developers & < $1M revenue), Professional Edition (per named user with offline NIST P-256 ECDSA .rswlic activation & perpetual Major.Minor fallback), and Enterprise & CI/CD Edition (unmetered headless runners & air-gapped deployment).'
    },
    {
      title: 'Royalty-Free Runtime Redistribution (REDIST) & Clean-Room Guarantee',
      detail:
        'Unmodified compiled runtime stubs (SetupWizard.exe, RsscMsiCa.dll, RsUpdate.exe, RaggieSoftHelp.exe, ShowcaseStub.exe) are redistributable royalty-free with zero watermarks, zero telemetry, and strict OS/ISO/OSS-only clean-room importers.'
    },
    {
      title: 'Three-Domain Ecosystem Separation & Runebreaker End-to-End Dogfooding',
      detail:
        'raggiesoftstudio.com serves enterprise procurement and signed B2B binaries; raggiesoft.dev hosts open-source MIT compilers (RaggieScript, Fin#) and UI labs; and raggiesoft.com ships consumer apps led by Runebreaker (.NET 11 + /MD C++20 .MSM game)—deliberately architected to stress-test Installer Studio runtime prerequisites, msi.dll Install-on-Demand level transitions, Showcase Studio DVD-ROM autorun.exe menus, and Help Studio player docs.'
    }
  ],
  ecosystemLinks: [
    { label: 'Visit RaggieSoft Studio (raggiesoftstudio.com)', url: 'https://raggiesoftstudio.com' },
    { label: 'Download Open Technical Preview', url: 'https://raggiesoftstudio.com/download' },
    { label: '8-Tool Platform Roadmap (/platform)', url: 'https://raggiesoftstudio.com/platform' },
    { label: 'Trust, SHA-256 & VPAT 2.5 Center (/trust)', url: 'https://raggiesoftstudio.com/trust' },
    { label: 'Open-Source Compilers (raggiesoft.dev)', url: 'https://raggiesoft.dev' },
    { label: 'CASE-06: Studio Architecture (/case-studies/raggiesoft-installer-studio)', url: '/case-studies/raggiesoft-installer-studio' },
    { label: 'CASE-07: Runebreaker Dogfooding (/case-studies/runebreaker-collector-delivery)', url: '/case-studies/runebreaker-collector-delivery' }
  ]
};
