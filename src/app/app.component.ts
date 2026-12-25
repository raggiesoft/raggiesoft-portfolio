/**
 * =============================================================================
 * File: src/app/app.component.ts
 * Application: Michael P. Ragsdale — Engineering & Section 508 Portfolio
 * Domain: https://michaelpragsdale.com
 * License: MIT License (Code) | CC BY-SA 4.0 (Creative Narrative References)
 * =============================================================================
 * READ-ALONG TEACHING OVERVIEW (100-Level JavaScript & Angular Signals Guide):
 *
 * 1. What is this file, and why does it exist?
 *    In Angular, a **Component** pairs two files together:
 *      - **The Template (`app.component.html`)**: The semantic HTML5 structure.
 *      - **The Component Class (`app.component.ts` — THIS FILE)**: Reactive state
 *        variables (`signal()`), derived selectors (`computed()`), client-side
 *        URL routing, View Transitions, keyboard focus management, and Light/Dark
 *        theme synchronization.
 *
 * 2. How does our 3-Tier "Listening Room" Information Architecture work?
 *    To give recruiters both instant `Cmd+F` scannability AND deep engineering
 *    documentation, `syncRouteFromPathname()` routes across **51 URLs**:
 *      - **Tier 1 (`/` — `'dossier'`)**: Complete all-in-one centered homepage
 *        dossier showing every card across all 5 sections for fast `Cmd+F` search.
 *      - **Tier 2 (`/<section>` + `/raggiesoft-studio`)**: Dedicated Studio
 *        explainer plus five section landing hubs (`/web-apps`, `/case-studies`,
 *        `/build-team`, `/experience`, `/education`) with a `left: 0` flush-left
 *        sticky navigation sidebar.
 *      - **Tier 3 (`/<section>/<slug>`)**: 44 individual deep-dive pages (`21`
 *        web apps + `9` case studies + `7` CI/CD tools + `4` career roles + `3`
 *        credentials) with a persistent flush-left sibling rail and Prev/Next links!
 *
 * 3. Accessibility & Progressive Enhancement Highlights:
 *    - **Same-Document View Transitions + Heading Focus Handoff**: Uses
 *      `document.startViewTransition()` when supported (respecting OS
 *      `prefers-reduced-motion: reduce`) and focuses `#page-main-heading`
 *      (`tabindex="-1"`) after route transitions so screen readers announce
 *      the new `<h1>` heading immediately.
 *    - **Modifier-Key Safe Links**: Ctrl/Cmd-clicking or middle-clicking any
 *      internal link opens a native browser tab cleanly without interception.
 * =============================================================================
 */

import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  OnInit,
  ViewChild,
  computed,
  inject,
  signal
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

import {
  ARCHITECTURAL_CASE_STUDIES,
  ArchitecturalCaseStudy,
  BUILD_TEAM_OVERVIEW,
  BUILD_TEAM_PROFILES,
  BuildTeamMember,
  CaseStudyLiveEmbedDemo,
  CaseStudyVisualFigure,
  DEVOPS_CONSTRUCTS,
  EDUCATION_CREDENTIALS,
  EXECUTIVE_PROFILE,
  EXPERIENCE_TIMELINE,
  EcosystemProperty,
  EducationEntry,
  ExperienceEntry,
  HIRING_PARAMETERS,
  InteriorSidebarAnchor,
  InteriorSidebarConfig,
  PORTFOLIO_STATIC_ROUTES,
  POLYGLOT_ECOSYSTEM,
  PortfolioView,
  ROLE_LENSES,
  RoleLens,
  SECTION_LANDINGS,
  STUDIO_EXPLAINER
} from './data/portfolio.data.ts';

/**
 * Union type restricting color-scheme state to three valid string literals.
 */
export type ThemeMode = 'system' | 'light' | 'dark';

/**
 * Generic helper function computing circular `prev` and `next` neighbors in any
 * read-only list (`T[]`) using JavaScript's modulo (`%`) wrap-around arithmetic:
 * - `(idx - 1 + list.length) % list.length` wraps index `0` cleanly to the end.
 * - `(idx + 1) % list.length` wraps the final index cleanly back to `0`.
 */
function computeAdjacent<T>(
  list: readonly T[],
  current: T | null,
  getKey: (item: T) => string
): { prev: T; next: T } | null {
  if (!current || list.length === 0) {
    return null;
  }
  const currentKey = getKey(current);
  const idx = list.findIndex((item) => getKey(item) === currentKey);
  if (idx === -1) {
    return null;
  }
  const prevIdx = (idx - 1 + list.length) % list.length;
  const nextIdx = (idx + 1) % list.length;
  return {
    prev: list[prevIdx],
    next: list[nextIdx]
  };
}

/**
 * TypeScript helper interface describing the browser's View Transitions API
 * (`document.startViewTransition`), allowing clean feature-detection without `any`.
 */
interface ViewTransitionHandle {
  readonly finished: Promise<void>;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionHandle;
};

@Component({
  selector: 'mpr-root',
  standalone: true,
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent implements OnInit {
  // Inject Angular's safe `DOCUMENT` wrapper around the browser's `document` object,
  // plus `DomSanitizer` for strictly allowlisted `https://music.raggiesoft.com/embed/...` iframes.
  private readonly document = inject(DOCUMENT);
  private readonly sanitizer = inject(DomSanitizer);

  /**
   * Reference to `<button #mobileMenuToggle>` in `app.component.html` so pressing
   * `Escape` while the mobile drawer is open returns keyboard focus to the trigger.
   */
  @ViewChild('mobileMenuToggle')
  private mobileMenuToggleRef?: ElementRef<HTMLButtonElement>;

  /**
   * Reference to `<iframe #caseStudyEmbedIframe>` on `/case-studies/story-cinema`
   * so `onEmbedResizeMessage` verifies `event.source === iframe.contentWindow`
   * before updating the host container's live auto-height!
   */
  @ViewChild('caseStudyEmbedIframe')
  private caseStudyEmbedIframeRef?: ElementRef<HTMLIFrameElement>;

  /**
   * Reference to `<aside #interiorSidebarEl>` on interior routes so when a user
   * navigates between deep-dive items (for instance, Web App #01 -> #19), the
   * newly active `[aria-current="page"]` row scrolls gently into view inside
   * the independent left rail without disturbing main-window scroll position.
   */
  @ViewChild('interiorSidebarEl')
  private interiorSidebarRef?: ElementRef<HTMLElement>;

  /**
   * Reference to the native HTML5 `<dialog #imageLightboxDialog>` element so we
   * invoke `.showModal()` for top-layer promotion, native `inert` background
   * focus containment, `Esc` dismissal, and invoker focus restoration.
   */
  @ViewChild('imageLightboxDialog')
  private imageLightboxDialogRef?: ElementRef<HTMLDialogElement>;

  /**
   * Tracks whether a `pointerdown` started outside `<dialog>`'s bounding box
   * on browsers (such as Safari) that do not yet implement `closedby="any"`,
   * ensuring text-selection drags that release over `::backdrop` never close it!
   */
  private lightboxPressedOutside = false;

  /*
   * ---------------------------------------------------------------------------
   * READ-ONLY DATASETS EXPOSED TO `app.component.html`
   * ---------------------------------------------------------------------------
   */
  protected readonly profile = EXECUTIVE_PROFILE;
  protected readonly totalStaticRoutes = 1 + PORTFOLIO_STATIC_ROUTES.length;
  protected readonly sectionLandings = SECTION_LANDINGS;
  protected readonly roleLenses = ROLE_LENSES;
  protected readonly hiringParameters = HIRING_PARAMETERS;
  protected readonly ecosystemList = POLYGLOT_ECOSYSTEM;
  protected readonly caseStudiesList = ARCHITECTURAL_CASE_STUDIES;
  protected readonly devopsConstructs = DEVOPS_CONSTRUCTS;
  protected readonly experienceList = EXPERIENCE_TIMELINE;
  protected readonly educationList = EDUCATION_CREDENTIALS;
  protected readonly buildTeamOverview = BUILD_TEAM_OVERVIEW;
  protected readonly buildTeamProfiles = BUILD_TEAM_PROFILES;
  protected readonly studioExplainer = STUDIO_EXPLAINER;

  /*
   * ===========================================================================
   * REACTIVE ROUTING & FILTER STATE WITH ANGULAR SIGNALS (`signal` & `computed`)
   * ===========================================================================
   */

  /**
   * Tracks which of the 11 portfolio views (`/` dossier, 5 section landing hubs,
   * or 5 item detail templates) is currently active.
   */
  protected readonly activeView = signal<PortfolioView>('dossier');

  /**
   * Stores the URL slug of whichever individual item is currently being viewed
   * (e.g., `'raggiesoft-music'`, `'raggiesoft-delivery-studio'`, `'jenna'`,
   * `'old-dominion-university'`, or `'tidewater-community-college'`), or `null`
   * when viewing `/` or a section landing hub.
   */
  protected readonly activeItemSlug = signal<string | null>(null);

  /**
   * Helper Computed Signals for top-bar `aria-current="page"` highlighting:
   * Returns `true` when the visitor is on either a section's landing hub OR
   * one of its nested child detail pages!
   */
  protected readonly isStudioSection = computed(
    () => this.activeView() === 'studio-overview'
  );

  protected readonly isWebAppsSection = computed(() => {
    const v = this.activeView();
    return v === 'web-apps-overview' || v === 'web-app-detail';
  });

  protected readonly isCaseStudiesSection = computed(() => {
    const v = this.activeView();
    return v === 'case-studies-overview' || v === 'case-study-detail';
  });

  protected readonly isBuildTeamSection = computed(() => {
    const v = this.activeView();
    return v === 'build-team-overview' || v === 'build-team-member';
  });

  protected readonly isExperienceSection = computed(() => {
    const v = this.activeView();
    return v === 'experience-overview' || v === 'experience-detail';
  });

  protected readonly isEducationSection = computed(() => {
    const v = this.activeView();
    return v === 'education-overview' || v === 'education-detail';
  });

  /**
   * Returns `true` on all 50 interior routes (`/raggiesoft-studio`, the 5 section
   * hubs, and all 44 individual deep-dive pages) and `false` on the root `/`
   * All-in-One Dossier—pinning `<aside class="mpr-left-sidebar">` flush left
   * (`left: 0`) strictly on interior routes while keeping `/` centered!
   */
  protected readonly isInteriorRoute = computed(
    () => this.activeView() !== 'dossier'
  );

  /**
   * Normalized canonical pathname for the currently active route (e.g.,
   * `'/case-studies/agentic-multimodal-accessibility'`).
   * Why do we need this for `#anchor` links? Because `src/index.html` declares
   * `<base href="/">`, a bare `href="#section"` would otherwise resolve to
   * `/#section` (jumping back to the homepage)! Prefixing `currentRoutePath()`
   * keeps every `"On This Page"` link anchored to the current sub-route.
   */
  protected readonly currentRoutePath = computed<string>(() => {
    const view = this.activeView();
    const slug = this.activeItemSlug();
    switch (view) {
      case 'studio-overview':
        return '/raggiesoft-studio';
      case 'web-apps-overview':
        return '/web-apps';
      case 'web-app-detail':
        return slug ? `/web-apps/${slug}` : '/web-apps';
      case 'case-studies-overview':
        return '/case-studies';
      case 'case-study-detail':
        return slug ? `/case-studies/${slug}` : '/case-studies';
      case 'build-team-overview':
        return '/build-team';
      case 'build-team-member':
        return slug ? `/build-team/${slug}` : '/build-team';
      case 'experience-overview':
        return '/experience';
      case 'experience-detail':
        return slug ? `/experience/${slug}` : '/experience';
      case 'education-overview':
        return '/education';
      case 'education-detail':
        return slug ? `/education/${slug}` : '/education';
      default:
        return '/';
    }
  });

  /**
   * Active detail item + circular Previous/Next neighbor Signals for all 5 sections:
   */
  protected readonly activeWebApp = computed<EcosystemProperty | null>(() => {
    if (this.activeView() !== 'web-app-detail') {
      return null;
    }
    const slug = this.activeItemSlug();
    return slug ? (this.ecosystemList.find((p) => p.id === slug) ?? null) : null;
  });

  protected readonly adjacentWebApps = computed(() =>
    computeAdjacent(this.ecosystemList, this.activeWebApp(), (p) => p.id)
  );

  protected readonly activeCaseStudy = computed<ArchitecturalCaseStudy | null>(() => {
    if (this.activeView() !== 'case-study-detail') {
      return null;
    }
    const slug = this.activeItemSlug();
    return slug ? (this.caseStudiesList.find((c) => c.id === slug) ?? null) : null;
  });

  protected readonly adjacentCaseStudies = computed(() =>
    computeAdjacent(this.caseStudiesList, this.activeCaseStudy(), (c) => c.id)
  );

  /**
   * Reactive Signals powering the Zero-Fixed-Pixel Fluid `Story Cinema™` Embed
   * Sandbox on `/case-studies/story-cinema`:
   *   - `selectedEmbedDemoId`: Which of the 3 live presentations is selected.
   *   - `embedAutoHeightPx`: Live intrinsic pixel height broadcast from inside
   *     `StoryCinemaEmbedPlayer.svelte` via `ResizeObserver` + `postMessage`
   *     (`null` falls back to pure CSS `aspect-ratio: 16 / 9` or `4 / 3`).
   *   - `selectedEmbedSnippetMode`: Toggles the copyable HTML reference block
   *     between `'mode1'` (Pure Zero-JS Fluid CSS) and `'mode2'` (Smart Auto-Height).
   */
  protected readonly selectedEmbedDemoId = signal<string>('');
  protected readonly embedAutoHeightPx = signal<number | null>(null);
  protected readonly selectedEmbedSnippetMode = signal<'mode1' | 'mode2'>('mode1');
  protected readonly embedSnippetCopied = signal<boolean>(false);

  /**
   * Reactive Signals powering the native HTML5 `<dialog>` full-resolution
   * inspection lightbox (strictly for `fig.expandable === true` figures such
   * as CASE-09's architectural audit plates, CASE-03's Win32 UI screenshots,
   * and CASE-08's signal-processing frames):
   */
  protected readonly lightboxOpenIndex = signal<number | null>(null);

  protected readonly expandableCaseFigures = computed<readonly CaseStudyVisualFigure[]>(() => {
    const study = this.activeCaseStudy();
    if (!study?.visualFigures) {
      return [];
    }
    return study.visualFigures.filter((f) => f.expandable === true);
  });

  protected readonly activeLightboxFigure = computed<CaseStudyVisualFigure | null>(() => {
    const idx = this.lightboxOpenIndex();
    const list = this.expandableCaseFigures();
    if (idx === null || idx < 0 || idx >= list.length) {
      return null;
    }
    return list[idx];
  });

  protected readonly activeEmbedDemo = computed<CaseStudyLiveEmbedDemo | null>(() => {
    const study = this.activeCaseStudy();
    const demos = study?.liveEmbedDemos;
    if (!demos || demos.length === 0) {
      return null;
    }
    const desiredId = this.selectedEmbedDemoId();
    return demos.find((d) => d.id === desiredId) ?? demos[0];
  });

  protected readonly activeEmbedSafeUrl = computed<SafeResourceUrl | null>(() => {
    const demo = this.activeEmbedDemo();
    if (!demo || !demo.embedUrl.startsWith('https://music.raggiesoft.com/embed/')) {
      return null;
    }
    return this.sanitizer.bypassSecurityTrustResourceUrl(demo.embedUrl);
  });

  protected readonly activeEmbedSnippetText = computed<string>(() => {
    const demo = this.activeEmbedDemo();
    if (!demo) {
      return '';
    }
    return this.selectedEmbedSnippetMode() === 'mode2'
      ? demo.mode2Snippet
      : demo.mode1Snippet;
  });

  protected readonly activeMember = computed<BuildTeamMember | null>(() => {
    if (this.activeView() !== 'build-team-member') {
      return null;
    }
    const slug = this.activeItemSlug();
    return slug ? (this.buildTeamProfiles.find((m) => m.slug === slug) ?? null) : null;
  });

  protected readonly adjacentMembers = computed(() =>
    computeAdjacent(this.buildTeamProfiles, this.activeMember(), (m) => m.slug)
  );

  protected readonly activeExperience = computed<ExperienceEntry | null>(() => {
    if (this.activeView() !== 'experience-detail') {
      return null;
    }
    const slug = this.activeItemSlug();
    return slug ? (this.experienceList.find((e) => e.slug === slug) ?? null) : null;
  });

  protected readonly adjacentExperiences = computed(() =>
    computeAdjacent(this.experienceList, this.activeExperience(), (e) => e.slug)
  );

  protected readonly activeEducation = computed<EducationEntry | null>(() => {
    if (this.activeView() !== 'education-detail') {
      return null;
    }
    const slug = this.activeItemSlug();
    return slug ? (this.educationList.find((ed) => ed.slug === slug) ?? null) : null;
  });

  protected readonly adjacentEducation = computed(() =>
    computeAdjacent(this.educationList, this.activeEducation(), (ed) => ed.slug)
  );

  /**
   * Dynamically builds the context-aware view-model for `<aside class="mpr-left-sidebar">`
   * (and the matching mobile hamburger drawer section on `< 64rem` screens)
   * across all 50 interior routes, returning `null` on `/`.
   */
  protected readonly interiorSidebar = computed<InteriorSidebarConfig | null>(() => {
    const view = this.activeView();
    const slug = this.activeItemSlug();
    if (view === 'dossier') {
      return null;
    }

    // 1. Engineering, Applied GenAI & Accessibility Case Studies (`/case-studies` & `/case-studies/:id`)
    if (view === 'case-studies-overview' || view === 'case-study-detail') {
      const study = this.activeCaseStudy();
      const anchors: InteriorSidebarAnchor[] =
        view === 'case-studies-overview'
          ? [
              { id: 'top', label: 'Overview & Discipline Filter', icon: 'ph-duotone ph-funnel' },
              { id: 'section-catalog', label: `All ${this.caseStudiesList.length} Case Studies`, icon: 'ph-duotone ph-files' }
            ]
          : [
              { id: 'top', label: 'Problem & Outcomes', icon: 'ph-duotone ph-target' },
              { id: 'case-engineering-breakdown', label: 'Engineering & QA Breakdown', icon: 'ph-duotone ph-wrench' },
              ...(study?.liveEmbedDemos && study.liveEmbedDemos.length > 0
                ? [{ id: 'live-embed-sandbox', label: 'Live Fluid Embed Sandbox', icon: 'ph-duotone ph-film-strip' }]
                : []),
              ...(study?.deepDiveSections && study.deepDiveSections.length > 0
                ? [{ id: 'case-extended-analysis', label: 'Extended Architecture', icon: 'ph-duotone ph-magnifying-glass' }]
                : []),
              ...(study?.visualFigures && study.visualFigures.length > 0
                ? [{ id: 'case-visual-artifacts', label: 'Visual Pipeline Artifacts', icon: 'ph-duotone ph-images' }]
                : []),
              { id: 'case-pagination', label: 'Previous / Next Study', icon: 'ph-duotone ph-arrows-left-right' }
            ];

      return {
        tocHeading: 'On This Page',
        anchors,
        siblingHeading: `Case Studies (${this.caseStudiesList.length})`,
        siblingAriaLabel: 'Case Studies Navigation',
        siblingIcon: 'ph-duotone ph-compass',
        siblings: [
          {
            href: '/case-studies',
            label: `All ${this.caseStudiesList.length} Case Studies`,
            icon: 'ph-duotone ph-squares-four',
            isActive: view === 'case-studies-overview'
          },
          ...this.caseStudiesList.map((c) => ({
            href: `/case-studies/${c.id}`,
            label: c.shortName,
            icon: 'ph-duotone ph-file-code',
            isActive: view === 'case-study-detail' && slug === c.id
          }))
        ]
      };
    }

    // 2. Live Web Application Ecosystem (`/web-apps` & `/web-apps/:id`)
    if (view === 'web-apps-overview' || view === 'web-app-detail') {
      const anchors: InteriorSidebarAnchor[] =
        view === 'web-apps-overview'
          ? [
              { id: 'top', label: 'Overview & Stack Filter', icon: 'ph-duotone ph-funnel' },
              { id: 'section-catalog', label: `All ${this.ecosystemList.length} Web Apps`, icon: 'ph-duotone ph-globe' }
            ]
          : [
              { id: 'top', label: 'Overview & Telemetry', icon: 'ph-duotone ph-target' },
              { id: 'webapp-architecture', label: 'Architecture & Section 508', icon: 'ph-duotone ph-shield-check' },
              { id: 'webapp-pagination', label: 'Previous / Next App', icon: 'ph-duotone ph-arrows-left-right' }
            ];

      return {
        tocHeading: 'On This Page',
        anchors,
        siblingHeading: `Live Web Apps (${this.ecosystemList.length})`,
        siblingAriaLabel: 'Live Web Applications Navigation',
        siblingIcon: 'ph-duotone ph-globe',
        siblings: [
          {
            href: '/web-apps',
            label: `All ${this.ecosystemList.length} Web Apps`,
            icon: 'ph-duotone ph-squares-four',
            isActive: view === 'web-apps-overview'
          },
          ...this.ecosystemList.map((p) => ({
            href: `/web-apps/${p.id}`,
            label: p.shortName,
            icon: 'ph-duotone ph-app-window',
            isActive: view === 'web-app-detail' && slug === p.id
          }))
        ]
      };
    }

    // 3. CI/CD & Media Automation Tooling (`/build-team` & `/build-team/:slug`)
    if (view === 'build-team-overview' || view === 'build-team-member') {
      const anchors: InteriorSidebarAnchor[] =
        view === 'build-team-overview'
          ? [
              { id: 'top', label: '5-Stage Pipeline Topology', icon: 'ph-duotone ph-stack' },
              { id: 'section-catalog', label: `All ${this.buildTeamProfiles.length} CI/CD Modules`, icon: 'ph-duotone ph-terminal-window' }
            ]
          : [
              { id: 'top', label: 'Module Overview & CLI', icon: 'ph-duotone ph-terminal-window' },
              { id: 'module-implementation', label: 'Capabilities & Rationale', icon: 'ph-duotone ph-wrench' },
              { id: 'module-terminal', label: 'Terminal Verification Log', icon: 'ph-duotone ph-code' },
              { id: 'module-pagination', label: 'Previous / Next Module', icon: 'ph-duotone ph-arrows-left-right' }
            ];

      return {
        tocHeading: 'On This Page',
        anchors,
        siblingHeading: `CI/CD Tooling (${this.buildTeamProfiles.length})`,
        siblingAriaLabel: 'CI/CD and Media Automation Modules',
        siblingIcon: 'ph-duotone ph-terminal-window',
        siblings: [
          {
            href: '/build-team',
            label: 'CI/CD Suite Overview',
            icon: 'ph-duotone ph-squares-four',
            isActive: view === 'build-team-overview'
          },
          ...this.buildTeamProfiles.map((m) => ({
            href: `/build-team/${m.slug}`,
            label: `${m.name} (${m.shortLabel})`,
            icon: 'ph-duotone ph-gear-six',
            isActive: view === 'build-team-member' && slug === m.slug
          }))
        ]
      };
    }

    // 4. Professional Experience (`/experience` & `/experience/:slug`)
    if (view === 'experience-overview' || view === 'experience-detail') {
      const anchors: InteriorSidebarAnchor[] =
        view === 'experience-overview'
          ? [
              { id: 'top', label: 'W-2 Availability Overview', icon: 'ph-duotone ph-briefcase' },
              { id: 'section-catalog', label: `Work History (${this.experienceList.length} Roles)`, icon: 'ph-duotone ph-buildings' }
            ]
          : [
              { id: 'top', label: 'Role & HR Verification', icon: 'ph-duotone ph-briefcase' },
              { id: 'experience-deliverables', label: 'Deliverables & Practices', icon: 'ph-duotone ph-wrench' },
              { id: 'experience-pagination', label: 'Previous / Next Role', icon: 'ph-duotone ph-arrows-left-right' }
            ];

      return {
        tocHeading: 'On This Page',
        anchors,
        siblingHeading: `Experience (${this.experienceList.length})`,
        siblingAriaLabel: 'Professional Experience Timeline',
        siblingIcon: 'ph-duotone ph-briefcase',
        siblings: [
          {
            href: '/experience',
            label: `All ${this.experienceList.length} Career Roles`,
            icon: 'ph-duotone ph-squares-four',
            isActive: view === 'experience-overview'
          },
          ...this.experienceList.map((e) => ({
            href: `/experience/${e.slug}`,
            label: e.shortName,
            icon: 'ph-duotone ph-buildings',
            isActive: view === 'experience-detail' && slug === e.slug
          }))
        ]
      };
    }

    // 5. Education & Credentials (`/education` & `/education/:slug`)
    if (view === 'education-overview' || view === 'education-detail') {
      const anchors: InteriorSidebarAnchor[] =
        view === 'education-overview'
          ? [
              { id: 'top', label: 'Academic & AHP Eligibility', icon: 'ph-duotone ph-graduation-cap' },
              { id: 'section-catalog', label: `All ${this.educationList.length} Credentials`, icon: 'ph-duotone ph-certificate' }
            ]
          : [
              { id: 'top', label: 'Credential Summary', icon: 'ph-duotone ph-graduation-cap' },
              { id: 'education-competencies', label: 'Competencies & Tie-In', icon: 'ph-duotone ph-wrench' },
              { id: 'education-pagination', label: 'Previous / Next Credential', icon: 'ph-duotone ph-arrows-left-right' }
            ];

      return {
        tocHeading: 'On This Page',
        anchors,
        siblingHeading: `Education (${this.educationList.length})`,
        siblingAriaLabel: 'Education and Credentials Navigation',
        siblingIcon: 'ph-duotone ph-graduation-cap',
        siblings: [
          {
            href: '/education',
            label: `All ${this.educationList.length} Credentials`,
            icon: 'ph-duotone ph-squares-four',
            isActive: view === 'education-overview'
          },
          ...this.educationList.map((ed) => ({
            href: `/education/${ed.slug}`,
            label: ed.shortName,
            icon: 'ph-duotone ph-certificate',
            isActive: view === 'education-detail' && slug === ed.slug
          }))
        ]
      };
    }

    // 6. RaggieSoft Studio Architectural Explainer (`/raggiesoft-studio`)
    return {
      tocHeading: 'On This Page',
      anchors: [
        { id: 'top', label: 'Platform Overview', icon: 'ph-duotone ph-package' },
        { id: 'studio-flagship', label: 'Flagship Delivery Studio', icon: 'ph-duotone ph-rocket-launch' },
        { id: 'studio-pillars', label: '8-Tool Roadmap (4×2)', icon: 'ph-duotone ph-squares-four' },
        { id: 'studio-governance', label: 'Licensing & Governance', icon: 'ph-duotone ph-scales' }
      ],
      siblingHeading: 'Related Studio Specs',
      siblingAriaLabel: 'Related RaggieSoft Studio Case Studies and Portals',
      siblingIcon: 'ph-duotone ph-stack',
      siblings: [
        { href: '/raggiesoft-studio', label: 'Studio Architecture Hub', icon: 'ph-duotone ph-package', isActive: true },
        { href: '/case-studies/raggiesoft-delivery-studio', label: 'CASE-06 • RaggieSoft Studio', icon: 'ph-duotone ph-file-code', isActive: false },
        { href: '/case-studies/runebreaker-collector-delivery', label: 'CASE-07 • Runebreaker Dogfood', icon: 'ph-duotone ph-game-controller', isActive: false },
        { href: '/case-studies/odu-section-508-gatekeeper', label: 'CASE-02 • ODU 508 & LMS', icon: 'ph-duotone ph-shield-check', isActive: false },
        { href: '/case-studies/agentic-multimodal-accessibility', label: 'CASE-09 • Agentic A11y & QA', icon: 'ph-duotone ph-terminal-window', isActive: false },
        { href: '/web-apps/raggiesoft-studio', label: '02 • raggiesoftstudio.com', icon: 'ph-duotone ph-globe', isActive: false },
        { href: '/web-apps/raggiesoft-dev', label: '03 • raggiesoft.dev', icon: 'ph-duotone ph-code', isActive: false }
      ]
    };
  });

  /**
   * Role-Lens Filter, Color Scheme, and Mobile Drawer Signals:
   */
  protected readonly activeLens = signal<RoleLens>('all');
  protected readonly themeMode = signal<ThemeMode>('system');
  protected readonly osPrefersDark = signal<boolean>(false);
  protected readonly mobileMenuOpen = signal<boolean>(false);

  protected readonly currentLensMeta = computed(() => {
    const selected = this.activeLens();
    return (
      this.roleLenses.find((lens) => lens.id === selected) ?? this.roleLenses[0]
    );
  });

  protected readonly filteredEcosystem = computed(() => {
    const lens = this.activeLens();
    return lens === 'all'
      ? this.ecosystemList
      : this.ecosystemList.filter((item) => item.lenses.includes(lens));
  });

  protected readonly filteredCaseStudies = computed(() => {
    const lens = this.activeLens();
    return lens === 'all'
      ? this.caseStudiesList
      : this.caseStudiesList.filter((study) => study.lenses.includes(lens));
  });

  protected readonly filteredExperience = computed(() => {
    const lens = this.activeLens();
    return lens === 'all'
      ? this.experienceList
      : this.experienceList.filter((exp) => exp.lenses.includes(lens));
  });

  protected readonly lensCounts = computed<Record<RoleLens, number>>(() => {
    const countFor = (lens: RoleLens): number => {
      if (lens === 'all') {
        return this.ecosystemList.length + this.caseStudiesList.length;
      }
      const ecoCount = this.ecosystemList.filter((p) =>
        p.lenses.includes(lens)
      ).length;
      const caseCount = this.caseStudiesList.filter((c) =>
        c.lenses.includes(lens)
      ).length;
      return ecoCount + caseCount;
    };

    return {
      all: countFor('all'),
      architecture: countFor('architecture'),
      accessibility: countFor('accessibility'),
      'data-etl': countFor('data-etl'),
      devops: countFor('devops')
    };
  });

  /**
   * Polite ARIA Live-Region status text read aloud when a Role-Lens button is clicked.
   */
  protected readonly filterAnnouncement = computed(() => {
    const meta = this.currentLensMeta();
    const sysCount = this.filteredEcosystem().length;
    const caseCount = this.filteredCaseStudies().length;
    const expCount = this.filteredExperience().length;
    return `Filter set to ${meta.label}. Displaying ${sysCount} production systems, ${caseCount} case studies, and ${expCount} experience records.`;
  });

  /*
   * ===========================================================================
   * LIFECYCLE INITIALIZATION (`ngOnInit`)
   * ===========================================================================
   */
  public ngOnInit(): void {
    const win = this.document.defaultView;
    if (!win) {
      return;
    }

    // 1. Hydrate saved theme override from localStorage (guarded for private windows)
    try {
      const saved = win.localStorage.getItem('color-scheme');
      if (saved === 'light' || saved === 'dark') {
        this.themeMode.set(saved);
      }
    } catch {
      // Ignore storage access exceptions in sandboxed contexts
    }

    // 2. Track OS `prefers-color-scheme: dark` for the "System (Dark/Light)" button label
    if (typeof win.matchMedia === 'function') {
      const mediaQuery = win.matchMedia('(prefers-color-scheme: dark)');
      this.osPrefersDark.set(mediaQuery.matches);
      mediaQuery.addEventListener('change', (event: MediaQueryListEvent) => {
        this.osPrefersDark.set(event.matches);
      });

      // Auto-close mobile navigation drawer if viewport widens to desktop (>= 64rem / 1024px)
      const desktopQuery = win.matchMedia('(min-width: 64rem)');
      desktopQuery.addEventListener('change', (event: MediaQueryListEvent) => {
        if (event.matches && this.mobileMenuOpen()) {
          this.mobileMenuOpen.set(false);
        }
      });
    }

    // 3. Synchronize manual theme overrides across multiple open browser tabs
    win.addEventListener('storage', (event: StorageEvent) => {
      if (event.key === 'color-scheme') {
        const nextMode: ThemeMode =
          event.newValue === 'light' || event.newValue === 'dark'
            ? event.newValue
            : 'system';
        this.applyThemeDomState(nextMode, false);
      }
    });

    // 4. Hydrate initial view from `window.location.pathname` and listen for Back/Forward
    this.syncRouteFromPathname(win.location.pathname);
    win.addEventListener('popstate', () => {
      this.syncRouteFromPathname(win.location.pathname);
    });
  }

  /*
   * ===========================================================================
   * CLIENT-SIDE SPA NAVIGATION, VIEW TRANSITIONS & FOCUS MANAGEMENT
   * ===========================================================================
   */

  /**
   * Navigates instantaneously between `/`, `/<section>`, and `/<section>/<slug>`
   * without full-page reloads—while preserving native browser behavior for
   * Cmd/Ctrl/Shift/middle clicks, animating cleanly with `document.startViewTransition`
   * when motion is allowed, and moving programmatic focus to `#page-main-heading`
   * so screen readers announce the new view!
   */
  protected navigateInternal(targetHref: string, event?: MouseEvent): void {
    if (
      event &&
      (event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0)
    ) {
      return;
    }

    const win = this.document.defaultView;
    if (!win) {
      return;
    }

    const hashIndex = targetHref.indexOf('#');
    const pathPart =
      hashIndex >= 0 ? targetHref.slice(0, hashIndex) || '/' : targetHref;
    const hashPart = hashIndex >= 0 ? targetHref.slice(hashIndex + 1) : '';

    const currentNormalized =
      (win.location.pathname || '/').replace(/\/+$/, '') || '/';
    const targetNormalized = pathPart.replace(/\/+$/, '') || '/';

    if (currentNormalized === targetNormalized && hashPart) {
      this.closeMobileMenu();
      return;
    }

    event?.preventDefault();
    this.closeMobileMenu();

    win.history.pushState({}, '', targetHref);

    // Helper executed once the new DOM view is mounted: scrolls and routes focus
    // to `#page-main-heading` (`tabindex="-1"`) so keyboard & screen-reader users
    // never lose their place when the previous view's clicked link unmounts!
    const finalizeScrollAndFocus = (): void => {
      if (hashPart) {
        win.setTimeout(() => {
          const el = this.document.getElementById(hashPart);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 40);
      } else {
        win.scrollTo({ top: 0, behavior: 'auto' });
        win.setTimeout(() => {
          const mainHeading = this.document.getElementById('page-main-heading');
          mainHeading?.focus({ preventScroll: true });

          // Keep the newly active sibling link visible inside the independent
          // flush-left `<aside>` scroll container without scrolling the window.
          const activeRailLink =
            this.interiorSidebarRef?.nativeElement.querySelector<HTMLElement>(
              'a[aria-current="page"]'
            );
          activeRailLink?.scrollIntoView({ block: 'nearest' });
        }, 20);
      }
    };

    const docWithVT = this.document as DocumentWithViewTransition;
    const prefersReducedMotion =
      typeof win.matchMedia === 'function' &&
      win.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Progressive enhancement: use Same-Document View Transitions when supported
    // and OS reduced-motion is NOT requested; otherwise update Signals immediately.
    if (
      typeof docWithVT.startViewTransition === 'function' &&
      !prefersReducedMotion &&
      currentNormalized !== targetNormalized
    ) {
      const transition = docWithVT.startViewTransition(() => {
        this.syncRouteFromPathname(targetNormalized);
      });
      transition.finished.finally(() => {
        finalizeScrollAndFocus();
      });
    } else {
      this.syncRouteFromPathname(targetNormalized);
      finalizeScrollAndFocus();
    }
  }

  /**
   * Resolves all 45 portfolio URL paths (`/`, 5 section hubs, and 39 item slugs)
   * into `activeView`, `activeItemSlug`, and `document.title` (WCAG 2.4.2).
   */
  private syncRouteFromPathname(rawPathname: string): void {
    const cleanPath = (rawPathname || '/').replace(/\/+$/, '') || '/';
    // Reset live embed height, copy feedback & any open lightbox on route change
    this.embedAutoHeightPx.set(null);
    this.embedSnippetCopied.set(false);
    this.closeLightboxIfOpen();

    // 0. Dedicated RaggieSoft Studio Architectural Explainer (`/raggiesoft-studio`)
    if (cleanPath === '/raggiesoft-studio') {
      this.activeView.set('studio-overview');
      this.activeItemSlug.set(null);
      this.document.title = this.studioExplainer.ogTitle;

      // 1. Live Web Application Ecosystem (`/web-apps` & `/web-apps/:slug`)
    } else if (cleanPath === '/web-apps') {
      this.activeView.set('web-apps-overview');
      this.activeItemSlug.set(null);
      this.document.title = this.sectionLandings.webApps.ogTitle;
    } else if (cleanPath.startsWith('/web-apps/')) {
      const slug = cleanPath.slice('/web-apps/'.length).toLowerCase();
      const matched = this.ecosystemList.find((p) => p.id === slug);
      if (matched) {
        this.activeView.set('web-app-detail');
        this.activeItemSlug.set(matched.id);
        this.document.title = matched.ogTitle;
      } else {
        this.activeView.set('web-apps-overview');
        this.activeItemSlug.set(null);
        this.document.title = this.sectionLandings.webApps.ogTitle;
      }

      // 2. Engineering & Accessibility Case Studies (`/case-studies` & `/case-studies/:slug`)
    } else if (cleanPath === '/case-studies') {
      this.activeView.set('case-studies-overview');
      this.activeItemSlug.set(null);
      this.document.title = this.sectionLandings.caseStudies.ogTitle;
    } else if (cleanPath.startsWith('/case-studies/')) {
      const slug = cleanPath.slice('/case-studies/'.length).toLowerCase();
      const matched = this.caseStudiesList.find((c) => c.id === slug);
      if (matched) {
        this.activeView.set('case-study-detail');
        this.activeItemSlug.set(matched.id);
        this.document.title = matched.ogTitle;
      } else {
        this.activeView.set('case-studies-overview');
        this.activeItemSlug.set(null);
        this.document.title = this.sectionLandings.caseStudies.ogTitle;
      }

      // 3. CI/CD & Infrastructure Suite (`/build-team` & `/build-team/:slug`)
    } else if (cleanPath === '/build-team') {
      this.activeView.set('build-team-overview');
      this.activeItemSlug.set(null);
      this.document.title =
        'CI/CD & Build Automation Suite | Michael P. Ragsdale';
    } else if (cleanPath.startsWith('/build-team/')) {
      const slug = cleanPath.slice('/build-team/'.length).toLowerCase();
      const matched = this.buildTeamProfiles.find((m) => m.slug === slug);
      if (matched) {
        this.activeView.set('build-team-member');
        this.activeItemSlug.set(matched.slug);
        this.document.title = matched.ogTitle;
      } else {
        this.activeView.set('build-team-overview');
        this.activeItemSlug.set(null);
        this.document.title =
          'CI/CD & Build Automation Suite | Michael P. Ragsdale';
      }

      // 4. Professional Experience (`/experience` & `/experience/:slug`)
    } else if (cleanPath === '/experience') {
      this.activeView.set('experience-overview');
      this.activeItemSlug.set(null);
      this.document.title = this.sectionLandings.experience.ogTitle;
    } else if (cleanPath.startsWith('/experience/')) {
      const slug = cleanPath.slice('/experience/'.length).toLowerCase();
      const matched = this.experienceList.find((e) => e.slug === slug);
      if (matched) {
        this.activeView.set('experience-detail');
        this.activeItemSlug.set(matched.slug);
        this.document.title = matched.ogTitle;
      } else {
        this.activeView.set('experience-overview');
        this.activeItemSlug.set(null);
        this.document.title = this.sectionLandings.experience.ogTitle;
      }

      // 5. Education & Credentials (`/education` & `/education/:slug`)
    } else if (cleanPath === '/education') {
      this.activeView.set('education-overview');
      this.activeItemSlug.set(null);
      this.document.title = this.sectionLandings.education.ogTitle;
    } else if (cleanPath.startsWith('/education/')) {
      const slug = cleanPath.slice('/education/'.length).toLowerCase();
      const matched = this.educationList.find((ed) => ed.slug === slug);
      if (matched) {
        this.activeView.set('education-detail');
        this.activeItemSlug.set(matched.slug);
        this.document.title = matched.ogTitle;
      } else {
        this.activeView.set('education-overview');
        this.activeItemSlug.set(null);
        this.document.title = this.sectionLandings.education.ogTitle;
      }

      // 6. Default Root All-in-One Recruiter Dossier (`/`)
    } else {
      this.activeView.set('dossier');
      this.activeItemSlug.set(null);
      this.document.title =
        'Michael P. Ragsdale | Full-Stack & Web Accessibility Engineer';
    }
  }

  /*
   * ===========================================================================
   * UI EVENT HANDLERS (MOBILE MENU, ESCAPE DISMISSAL, FILTER & THEME)
   * ===========================================================================
   */

  /**
   * Smoothly jumps to an in-page `#anchor` section from the flush-left sidebar
   * or mobile drawer without `<base href="/">` redirecting to `/#<anchorId>`.
   */
  protected scrollToSectionAnchor(anchorId: string, event?: MouseEvent): void {
    if (
      event &&
      (event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0)
    ) {
      return;
    }

    const win = this.document.defaultView;
    if (!win) {
      return;
    }

    event?.preventDefault();
    this.closeMobileMenu();

    const fullHref = `${this.currentRoutePath()}#${anchorId}`;
    win.history.replaceState({}, '', fullHref);

    const targetEl = this.document.getElementById(anchorId);
    if (!targetEl) {
      return;
    }

    const prefersReducedMotion =
      typeof win.matchMedia === 'function' &&
      win.matchMedia('(prefers-reduced-motion: reduce)').matches;

    targetEl.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start'
    });
  }

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  protected closeMobileMenu(): void {
    if (this.mobileMenuOpen()) {
      this.mobileMenuOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  protected onEscapeKey(): void {
    // Note: When `<dialog>` is open as a modal (`showModal()`), the browser
    // handles `Escape` natively for `<dialog>`—we only close the mobile menu
    // if the lightbox is NOT currently open.
    if (this.imageLightboxDialogRef?.nativeElement.open) {
      return;
    }
    if (this.mobileMenuOpen()) {
      this.mobileMenuOpen.set(false);
      this.mobileMenuToggleRef?.nativeElement.focus();
    }
  }

  /**
   * Allows `ArrowLeft` and `ArrowRight` keyboard comparison stepping between
   * Before/After plates (such as CASE-09's identical-angle elevator figures!)
   * whenever the native `<dialog>` inspection lightbox is open.
   */
  @HostListener('document:keydown', ['$event'])
  protected onDocumentKeydown(event: KeyboardEvent): void {
    const dlg = this.imageLightboxDialogRef?.nativeElement;
    if (!dlg || !dlg.open || this.expandableCaseFigures().length <= 1) {
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.stepLightbox(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.stepLightbox(1);
    }
  }

  /*
   * ===========================================================================
   * NATIVE HTML5 `<dialog>` FULL-RESOLUTION IMAGE INSPECTION LIGHTBOX
   * ===========================================================================
   */

  /**
   * Opens the native `<dialog>` modal via `.showModal()` for an expandable
   * `CaseStudyVisualFigure`. The browser automatically marks the background
   * document `inert`, traps `Tab` focus inside `<dialog>`, handles `Esc`, and
   * restores focus to the invoking `<button>` when closed!
   */
  protected openFigureLightbox(fig: CaseStudyVisualFigure): void {
    if (!fig.expandable) {
      return;
    }
    const list = this.expandableCaseFigures();
    const idx = list.findIndex((item) => item.imageUrl === fig.imageUrl);
    if (idx === -1) {
      return;
    }
    this.lightboxOpenIndex.set(idx);

    const dlg = this.imageLightboxDialogRef?.nativeElement;
    if (dlg && !dlg.open) {
      dlg.showModal();
    }
  }

  /**
   * Cycles backward (`-1`) or forward (`+1`) through the current case study's
   * expandable figures inside the open `<dialog>` lightbox.
   */
  protected stepLightbox(delta: -1 | 1): void {
    const list = this.expandableCaseFigures();
    const current = this.lightboxOpenIndex();
    if (current === null || list.length <= 1) {
      return;
    }
    const nextIdx = (current + delta + list.length) % list.length;
    this.lightboxOpenIndex.set(nextIdx);
  }

  /**
   * Cleans up `returnValue` and resets `lightboxOpenIndex` whenever `<dialog>`
   * closes (via `<form method="dialog">`, `Esc`, mobile back gesture, or
   * `closedby="any"` backdrop light-dismiss).
   */
  protected onLightboxNativeClose(): void {
    const dlg = this.imageLightboxDialogRef?.nativeElement;
    if (dlg) {
      dlg.returnValue = '';
    }
    this.lightboxOpenIndex.set(null);
    this.lightboxPressedOutside = false;
  }

  private closeLightboxIfOpen(): void {
    const dlg = this.imageLightboxDialogRef?.nativeElement;
    if (dlg?.open) {
      dlg.close();
    }
    this.lightboxOpenIndex.set(null);
  }

  /**
   * Progressive-Enhancement Light-Dismiss Fallback for Safari (`!('closedBy' in HTMLDialogElement.prototype)`):
   * Checks whether BOTH `pointerdown` and `pointerup` occurred outside `<dialog>`'s
   * bounding box so clicking `::backdrop` closes the modal cleanly everywhere
   * without misfiring if a user drags a text selection out onto the backdrop!
   */
  private isPointerOutsideDialog(event: PointerEvent, dlg: HTMLDialogElement): boolean {
    const rect = dlg.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  }

  protected onLightboxPointerDown(event: PointerEvent): void {
    const dlg = this.imageLightboxDialogRef?.nativeElement;
    if (!dlg || 'closedBy' in HTMLDialogElement.prototype) {
      return;
    }
    this.lightboxPressedOutside = this.isPointerOutsideDialog(event, dlg);
  }

  protected onLightboxPointerUp(event: PointerEvent): void {
    const dlg = this.imageLightboxDialogRef?.nativeElement;
    if (!dlg || 'closedBy' in HTMLDialogElement.prototype) {
      return;
    }
    if (this.lightboxPressedOutside && this.isPointerOutsideDialog(event, dlg)) {
      dlg.close();
    }
    this.lightboxPressedOutside = false;
  }

  protected selectLens(lens: RoleLens): void {
    this.activeLens.set(lens);
  }

  /**
   * Switches the active live `Story Cinema™` presentation inside `/case-studies/story-cinema`
   * and resets `embedAutoHeightPx` to `null` so the new demo's CSS `aspect-ratio`
   * (`16 / 9` or `4 / 3`) holds cleanly until the iframe reports its live height.
   */
  protected selectEmbedDemo(demoId: string): void {
    if (this.selectedEmbedDemoId() === demoId) {
      return;
    }
    this.selectedEmbedDemoId.set(demoId);
    this.embedAutoHeightPx.set(null);
    this.embedSnippetCopied.set(false);
  }

  protected selectEmbedSnippetMode(mode: 'mode1' | 'mode2'): void {
    this.selectedEmbedSnippetMode.set(mode);
    this.embedSnippetCopied.set(false);
  }

  protected copyActiveEmbedSnippet(): void {
    const text = this.activeEmbedSnippetText();
    const nav = this.document.defaultView?.navigator;
    if (!text || !nav?.clipboard) {
      return;
    }
    nav.clipboard.writeText(text).then(
      () => {
        this.embedSnippetCopied.set(true);
      },
      () => {
        this.embedSnippetCopied.set(false);
      }
    );
  }

  /**
   * Mode 2 Cross-Window `postMessage` Auto-Height Receiver (`rs-story-cinema:resize`):
   * Verifies both trusted origin (`https://music.raggiesoft.com` or local Vite dev ports)
   * AND `event.source === iframe.contentWindow` before resizing the fluid embed stage.
   */
  @HostListener('window:message', ['$event'])
  protected onEmbedResizeMessage(event: MessageEvent): void {
    if (
      !event ||
      (event.origin !== 'https://music.raggiesoft.com' &&
        event.origin !== 'http://localhost:5173' &&
        event.origin !== 'http://localhost:4173')
    ) {
      return;
    }
    const iframeEl = this.caseStudyEmbedIframeRef?.nativeElement;
    if (!iframeEl || iframeEl.contentWindow !== event.source) {
      return;
    }
    const payload = event.data as { type?: unknown; height?: unknown } | null;
    if (!payload || typeof payload !== 'object' || payload.type !== 'rs-story-cinema:resize') {
      return;
    }
    const nextHeight = Number(payload.height);
    if (!Number.isFinite(nextHeight) || nextHeight < 180 || nextHeight > 2400) {
      return;
    }
    this.embedAutoHeightPx.set(Math.ceil(nextHeight));
  }

  protected setThemeMode(mode: ThemeMode): void {
    this.applyThemeDomState(mode, true);
  }

  private applyThemeDomState(mode: ThemeMode, persistToStorage: boolean): void {
    this.themeMode.set(mode);
    const meta = this.document.querySelector<HTMLMetaElement>(
      'meta[name="color-scheme"]'
    );
    const root = this.document.documentElement;

    if (mode === 'system') {
      if (meta) {
        meta.content = 'light dark';
      }
      root.removeAttribute('data-theme');
      if (persistToStorage) {
        try {
          this.document.defaultView?.localStorage.removeItem('color-scheme');
        } catch {
          // Ignore storage exceptions
        }
      }
    } else {
      if (meta) {
        meta.content = mode;
      }
      root.setAttribute('data-theme', mode);
      if (persistToStorage) {
        try {
          this.document.defaultView?.localStorage.setItem('color-scheme', mode);
        } catch {
          // Ignore storage exceptions
        }
      }
    }
  }
}
