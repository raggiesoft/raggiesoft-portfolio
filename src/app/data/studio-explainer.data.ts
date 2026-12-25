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
 *      - Which flagship product anchors the suite (**RaggieSoft Delivery Studio —
 *        Coming Soon**, folding Installer, Launcher & Showcase Studio), and how is it built (`cl.exe /MT` Win32
 *        C++20 across `x64` & `ARM64`, zero external runtime dependencies)?
 *      - How do compile-time WCAG 2.2 AA / Revised Section 508 VPAT 2.5 emission
 *        (`--emit-vpat`), **RaggieSoft Prism** (`msiprism.exe`, MPL-2.0), and
 *        **RaggieSoft Capsule** (`rswsfx.exe`, MPL-2.0) work together?
 *      - How does the 4 × 2 Pillar 8-Tool Studio catalog (6 Enterprise B2B + 2
 *        Free MIT Creator IDEs) connect with `raggiesoft.dev` and `raggiesoft.com`?
 * =============================================================================
 */

import type {
  ReferenceLinkItem,
  TitledDetailItem,
  VitalStatItem
} from './portfolio.types.ts';

/**
 * TypeScript blueprint for each Pillar in RaggieSoft Studio.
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
    readonly imageUrl: string;
    readonly imageAlt: string;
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
    'Inside RaggieSoft Studio: native Win32 C++20 Delivery Studio, WCAG 2.2 AA VPAT 2.5 compilers, MPL-2.0 Prism & Capsule, and the 8-tool ecosystem.',
  ogImageUrl:
    'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-raggiesoft-studio-suite.jpg',
  ogImageAlt:
    'RaggieSoft Studio 8-Tool Enterprise Software Delivery & Accessibility Platform — Architected by Michael P. Ragsdale',
  eyebrow: 'Flagship Systems & Section 508 Engineering Platform • raggiesoftstudio.com',
  heading: 'RaggieSoft Studio — Enterprise Software Delivery & Accessibility Platform',
  subtitle:
    'Zero-Dependency Native Win32 C++20 Software Delivery, Automated Section 508 / WCAG 2.2 AA VPAT 2.5 Conformance, and Air-Gap-Ready Developer Toolchains',
  executiveQuote:
    '“Release engineering and Section 508 accessibility should never be disconnected afterthoughts. RaggieSoft Studio compiles human-readable, Git-diffable manifests directly into native x64/ARM64 Windows deliverables—and verifies keyboard, screen-reader, High-Contrast, and VPAT 2.5 conformance at build time.”',
  overviewParagraphs: [
    'RaggieSoft Studio (https://raggiesoftstudio.com) is an independent enterprise software delivery and digital accessibility platform founded and architected in Norfolk, Virginia by Michael P. Ragsdale. Rather than forcing release teams to maintain opaque binary project files, gigabyte-scale runtime prerequisites, or cloud-tethered build agents, every Studio compiler is engineered from first principles in static /MT Win32 C++20 and modern .NET—operating 100% offline inside air-gapped corporate, university, and public-sector networks.',
    'Organized across a balanced 4 × 2 pillar architecture (6 commercial enterprise B2B workstations + 2 free MIT creator IDEs), RaggieSoft Studio is led by flagship RaggieSoft Delivery Studio—unifying MSI/MSM/MST/MSP packaging, ~320 KB .ico-only Stage 1 web bootstrappers (RsWebStub.exe), Stage 2 full-screen immersive Collector/DVD launchpads (SetupWizard.exe), facility kiosks, and static-CDN app shelves—alongside open-source MPL-2.0 utilities (RaggieSoft Prism & Capsule) and automated HTML5 ITI VPAT 2.5 report generation (--emit-vpat).'
  ],
  homeSpotlightBullets: [
    'Flagship Workstation — RaggieSoft Delivery Studio ("Install Without Limits" • 301 target of installwithoutlimits.com): Native static /MT Win32 C++20 IDE (DeliveryStudio.exe) and headless CI compiler (rsdeliver.exe) uniting x64 & ARM64 .msi/.msm/.mst/.msp packaging, Two-Stage .ico-only Web EXEs, Collector DVD Hubs, Kiosks, and App Shelves.',
    'Two-Stage Web Bootstrapper -> Immersive Stage 2 Setup & SDDL Servicing: Pairs a tiny .ico-only RsWebStub.exe (Light/Dark/High-Contrast, pause-on-Cancel confirmation, bcrypt SHA-256, Wine/Whisky-safe RFC 1951 ZIP unpack) with context-aware SetupWizard.exe (release-manifest.json vs. offline disc-manifest.json).',
    'Compile-Time VPAT 2.5 & Open-Source Companions: Emits procurement-ready HTML5 ITI VPAT 2.5 reports (--emit-vpat) alongside MPL-2.0 RaggieSoft Prism (msiprism.exe) & Capsule (rswsfx.exe) and MIT-licensed RaggieScript (.rssc) on raggiesoft.dev.'
  ],
  vitalStats: [
    { label: 'Enterprise Portal', value: 'raggiesoftstudio.com' },
    { label: 'Flagship Workstation', value: 'Delivery Studio (Coming Soon)', isBadge: true },
    { label: 'Native Runtime Engine', value: 'Static /MT Win32 C++20 (x64 & ARM64)' },
    { label: 'Code Signing', value: 'Azure Artifact Signing + BYO .PFX / Cert Store' },
    { label: 'Compliance Output', value: 'HTML5 ITI VPAT 2.5 (WCAG 2.2 AA / 508)', isBadge: true },
    { label: 'B2B Software License', value: 'Common Paper SLA v1.1 (6 Tools + REDIST)' },
    { label: 'OSS Companions', value: 'MPL-2.0 (Prism/Capsule) • MIT (2 Creator IDEs)' }
  ],
  flagshipCapabilities: [
    {
      title: 'Deterministic Plain-Text Manifests (.rsdp, .rsds, .rsdi) & Lossless AST',
      detail:
        'Unifies legacy installer, launchpad, and app-shelf projects into clean, comment-preserving INI-style manifests designed for Git pull-request review, CI/CD automation, and AI coding agents (/schemas/v1/*, /llms-full.txt).'
    },
    {
      title: 'Two-Stage .ico-Only Web Bootstrapper (RsWebStub.exe) -> Unified Stage 2 SetupWizard.exe',
      detail:
        'Compiles a ~320 KB static /MT x64 web dialog (embedding only the author’s multi-DPI .ico + custom caption) that verifies streaming SHA-256 via bcrypt.dll, unpacks .zip assets in-process for Windows 11 and Wine/Whisky parity, and hands off to context-aware SetupWizard.exe.'
    },
    {
      title: 'Direct System32 MSI SQL, SDDL-Hardened Package Cache & 4-Preference Accessibility',
      detail:
        'Invokes native Windows SDK APIs (msi.dll, cabinet.dll, SDDL DACLs) for x64/ARM64 .msi/.msp servicing while honoring WCAG 2.2 AA (>= 4.5:1, >= 44px), dual-palette Light/Dark themes, Reduced Motion, High Contrast, SPI_GETSCREENREADER startup mute, and --emit-vpat.'
    },
    {
      title: '20-Chapter Offline F1 Documentation Viewer (RaggieSoftHelp.exe)',
      detail:
        'Bundles a zero-network offline HTML5 documentation pack wired directly to F1 context keys across DeliveryStudio.exe, msiprism.exe, rswsfx.exe, and DialogSampler.exe.'
    }
  ],
  openSourceCompanions: [
    {
      title: 'RaggieSoft Prism (msiprism.exe — MPL-2.0 Open Source)',
      detail:
        'Standalone 64-bit Windows Installer table inspector, live SQL DDL/DML query console, Summary Information editor, binary stream extractor, and Two-MSI -> .MSP Patch Builder.'
    },
    {
      title: 'RaggieSoft Capsule (rswsfx.exe — MPL-2.0 Open Source)',
      detail:
        'High-ratio LZMS self-extracting archive compiler featuring SHA-256 payload integrity verification, silent enterprise extraction flags, and accessible progress UI.'
    },
    {
      title: 'RaggieScript (.rssc — MIT Open Source on raggiesoft.dev)',
      detail:
        'Gradually typed, sandboxed domain-specific language (use delivery;, use help;, use training;, use crossroads;) compiling to RSWBC2 stack bytecode and zero-eval() ES2022.'
    },
    {
      title: 'CC BY 4.0 Open Grammars, JSON Schemas & AI Agent Specs',
      detail:
        'Publishes formal EBNF grammars, JSON schemas (/schemas/v1/* including rsdp.ebnf, release-manifest.schema.json, and disc-manifest.schema.json), /llms.txt, and /SKILL.md openly under CC BY 4.0.'
    }
  ],
  pillars: [
    {
      pillarCode: 'PILLAR 01 • UNIFIED SOFTWARE DELIVERY & OFFLINE DOCUMENTATION',
      title: 'Native MSI Packaging, Two-Stage Web/DVD Hubs, App Shelves & F1 Manuals',
      executiveOutcome:
        'Ship signed x64 and ARM64 Windows software, Collector/USB launchpads, and sub-5ms offline F1 manuals from plain-text Git manifests.',
      tools: [
        {
          name: 'RaggieSoft Delivery Studio',
          statusBadge: 'Flagship Workstation • Coming Soon',
          cliAndSchema: 'rsdeliver.exe • .rsdp / .rsds / .rssc',
          summary:
            'Consolidates Windows 11 x64 & ARM64 MSI/MSM/MST/MSP packaging, .ico-only Stage 1 Web EXEs, Collector DVD Hubs, Kiosks, and Static-CDN App Shelves with --emit-vpat (301 target of installwithoutlimits.com).',
          studioUrl: 'https://raggiesoftstudio.com/delivery-studio',
          imageUrl: 'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-delivery-studio.jpg',
          imageAlt: 'RaggieSoft Delivery Studio 3D workstation box and feature card showing Two-Stage Tiny Web EXE, Enterprise MSI, Static /MT Win32 C++20, and VPAT 2.5'
        },
        {
          name: 'RaggieSoft Help Studio',
          statusBadge: 'In Active Development',
          cliAndSchema: 'rshbuild.exe • .rshp / .rshm.json',
          summary:
            'Legacy .CHM/.HLP clean-room importer, Named-Pipe offline F1 viewer compiler (dogfooded inside Delivery Studio today), and static 3-column Reference Portal generator.',
          studioUrl: 'https://raggiesoftstudio.com/help-studio',
          imageUrl: 'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-help-studio.jpg',
          imageAlt: 'RaggieSoft Help Studio 3D workstation box and feature card showing .CHM/.HLP migration, modular .rshm packs, Named Pipe F1 routing, and VPAT 2.5'
        }
      ]
    },
    {
      pillarCode: 'PILLAR 02 • COMPILE-TIME ACCESSIBILITY & STRUCTURED COMPLIANCE',
      title: 'Shift-Left Source-Code WCAG 2.2 AA, Section 508 & ISO 14289-1 Compilation',
      executiveOutcome:
        'Catch accessibility defects directly in source code and compile tagged technical manuals and accessible forms deterministically from plain text.',
      tools: [
        {
          name: 'RaggieSoft Accessibility Studio',
          statusBadge: 'In Active Development',
          cliAndSchema: 'a11y-studio-cli.exe • .a11yproj / SARIF 2.1.0',
          summary:
            'Offline source-level HTML/JSX/Angular/Svelte/WebVTT WCAG 2.2 AA & Section 508 workstation IDE and CI gate (301 target of a11y.raggiesoft.com).',
          studioUrl: 'https://raggiesoftstudio.com/accessibility-studio',
          imageUrl: 'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-accessibility-studio.jpg',
          imageAlt: 'RaggieSoft Accessibility Studio 3D workstation box and feature card showing source-level HTML5/ARIA/CSS/WebVTT auditing, Monaco Guided Fix diffs, and SARIF 2.1.0'
        },
        {
          name: 'RaggieSoft Document Studio',
          statusBadge: 'In Active Development',
          cliAndSchema: 'rsdoc.exe • .rsdoc / .rsdf',
          summary:
            'Deterministic plain-text-to-ISO 14289-1 tagged technical manual and accessible form compiler with built-in Matterhorn Protocol byte verification.',
          studioUrl: 'https://raggiesoftstudio.com/document-studio',
          imageUrl: 'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-document-studio.jpg',
          imageAlt: 'RaggieSoft Document Studio 3D workstation box and feature card showing plain-text Markdown compilation to verified tagged technical manuals and forms'
        }
      ]
    },
    {
      pillarCode: 'PILLAR 03 • WORKFORCE TRAINING & LOCAL-FIRST LOCALIZATION',
      title: 'Bandwidth-Resilient SCORM Courseware & Local String/Caption Governance',
      executiveOutcome:
        'Deliver WebVTT-captioned compliance training and localized UI catalogs 100% locally inside corporate perimeters.',
      tools: [
        {
          name: 'RaggieSoft Training Studio',
          statusBadge: 'In Active Development',
          cliAndSchema: 'rstbuild.exe • .rstp',
          summary:
            'Plain-text Markdown + WebVTT compiler producing < 50 KB WCAG 2.2 AA SCORM 1.2, SCORM 2004, xAPI, and cmi5 packages for enterprise LMS deployments.',
          studioUrl: 'https://raggiesoftstudio.com/training-studio',
          imageUrl: 'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-training-studio.jpg',
          imageAlt: 'RaggieSoft Training Studio 3D workstation box and feature card showing plain-text .rstp compilation into < 50 KB WCAG 2.2 AA SCORM 1.2 and 2004 courseware'
        },
        {
          name: 'RaggieSoft Localization Studio',
          statusBadge: 'In Active Development',
          cliAndSchema: 'rsloc.exe • .rsloc / XLIFF 2.1',
          summary:
            'Local-first string table, XLIFF 2.1, Delivery Studio .rslang, and WebVTT localization workbench enforcing format-token and Win32 &Key accelerator safety.',
          studioUrl: 'https://raggiesoftstudio.com/localization-studio',
          imageUrl: 'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-localization-studio.jpg',
          imageAlt: 'RaggieSoft Localization Studio 3D workstation box and feature card showing XLIFF 2.1, format-token locking, <= 25 CPS caption checks, and BCP 47 validation'
        }
      ]
    },
    {
      pillarCode: 'CREATOR ECOSYSTEM • 100% FREE & OPEN SOURCE (MIT LICENSE)',
      title: 'Accessible Digital Book Publishing & Synchronized WebVTT Audio Mastering',
      executiveOutcome:
        'Empower independent presses, educators, and musicians with free MIT workstations built on the same native C++20 compliance engine.',
      tools: [
        {
          name: 'RaggieSoft Publishing Studio',
          statusBadge: 'Free MIT License',
          cliAndSchema: 'rspub.exe • .rspub / .rssc',
          summary:
            'Free MIT digital book, Story Crossroads branching-narrative graph auditor, WCAG theme validator, and author-signed reader add-on compiler.',
          studioUrl: 'https://raggiesoftstudio.com/publishing-studio',
          imageUrl: 'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-publishing-studio.jpg',
          imageAlt: 'RaggieSoft Publishing Studio 3D workstation box and feature card showing .EPUB/.DOCX/Markdown import, Story Crossroads branch canvas, and WCAG 2.2 AA'
        },
        {
          name: 'RaggieSoft Audio Studio',
          statusBadge: 'Free MIT License',
          cliAndSchema: 'rsaudio.exe • .rsap / .vtt',
          summary:
            'Free MIT real-time WASAPI waveform tap-to-sync WebVTT caption/lyric studio, <= 22 CPS reading-speed gate, and ISO 3901 ISRC validator.',
          studioUrl: 'https://raggiesoftstudio.com/audio-studio',
          imageUrl: 'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-audio-studio.jpg',
          imageAlt: 'RaggieSoft Audio Studio 3D workstation box and feature card showing visual waveform tap-to-sync .VTT lyrics, <= 22 CPS auditor, and album add-on packager'
        }
      ]
    }
  ],
  licensingAndGovernance: [
    {
      title: 'Common Paper Software License Agreement v1.1 (6 B2B Studio Products)',
      detail:
        'Standardizes enterprise procurement across our 6 B2B workstations on the industry-trusted Common Paper SLA v1.1 (Virginia law), paired with 2 100% free MIT creator workstations (Publishing & Audio Studio).'
    },
    {
      title: 'Planned v1.0 GA Organization-Scaled Editions & Perpetual Fallback',
      detail:
        'Community Edition ($0 for individuals, OSI open-source, schools, 501(c)(3) non-profits, and teams < 5 developers & < $1M revenue), Professional Edition (per named user with offline NIST P-256 ECDSA .rswlic activation & perpetual Major.Minor fallback), and Enterprise & CI/CD Edition (unmetered headless runners & air-gapped deployment).'
    },
    {
      title: 'Royalty-Free Runtime Redistribution (REDIST) & Clean-Room Guarantee',
      detail:
        'Unmodified compiled runtime stubs (RsWebStub.exe, SetupWizard.exe, RsscMsiCa.dll, RsUpdate.exe, RaggieSoftHelp.exe) are redistributable royalty-free with zero watermarks, zero telemetry, and strict OS/ISO/OSS-only clean-room importers.'
    },
    {
      title: 'Three-Domain Ecosystem Separation & Runebreaker End-to-End Dogfooding',
      detail:
        'raggiesoftstudio.com serves enterprise procurement; raggiesoft.dev hosts open-source MIT compilers (RaggieScript, Fin#) and UI labs; and raggiesoft.com ships consumer apps led by Runebreaker (.NET 11 + /MD C++20 .MSM game)—architected to stress-test Delivery Studio two-stage web/DVD setups, msi.dll Install-on-Demand, and Help Studio player docs.'
    }
  ],
  ecosystemLinks: [
    { label: 'Visit RaggieSoft Studio (raggiesoftstudio.com)', url: 'https://raggiesoftstudio.com' },
    { label: 'Explore Delivery Studio (/delivery-studio)', url: 'https://raggiesoftstudio.com/delivery-studio' },
    { label: '8-Tool Platform Architecture (/platform)', url: 'https://raggiesoftstudio.com/platform' },
    { label: 'Trust, SHA-256 & VPAT 2.5 Center (/trust)', url: 'https://raggiesoftstudio.com/trust' },
    { label: 'Open-Source Compilers (raggiesoft.dev)', url: 'https://raggiesoft.dev' },
    { label: 'CASE-06: Studio Architecture (/case-studies/raggiesoft-delivery-studio)', url: '/case-studies/raggiesoft-delivery-studio' },
    { label: 'CASE-07: Runebreaker Dogfooding (/case-studies/runebreaker-collector-delivery)', url: '/case-studies/runebreaker-collector-delivery' }
  ]
};
