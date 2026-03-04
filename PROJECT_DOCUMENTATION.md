# SHG Financial Literacy Platform — Project Documentation

> **Project Name:** Skill-wareness (SHG App)
> **Type:** Internal / Social Impact — Financial Literacy for SHG Women
> **Status:** Active Development (Frontend PoC)
> **Last Updated:** March 4, 2026

---

## 1. Project Overview

### 1.1 Problem Statement

Millions of women in India's Self Help Groups (SHGs), particularly in northeastern states like Assam, lack access to structured financial literacy education. Language barriers, low digital literacy, and absence of localized e-learning tools prevent these women from understanding core financial concepts such as budgeting, saving, investing, and fraud prevention — directly limiting their economic empowerment.

### 1.2 Objective & Business Use Case

Build a **multilingual, mobile-first financial literacy platform** that empowers SHG women through:

- **Localized content** — Courses available in Assamese, Bengali, Hindi, and English
- **Multi-role access** — Separate experiences for Learners, Facilitators, and Government Officials
- **Interactive learning** — Modules with quizzes, scenarios (savings sliders), and visual progress tracking
- **Offline-ready design patterns** — Offline indicators and localStorage persistence for low-connectivity environments
- **Program monitoring** — Government and Facilitator dashboards with district-level analytics, completion rates, and impact metrics

The platform directly aligns with India's **National Rural Livelihoods Mission (NRLM)** goals for SHG-based financial inclusion.

---

## 2. Project Functionality

### 2.1 What the System Does

The platform is a single-page application (SPA) that guides users through a linear flow:

1. **Language Selection** → Choose one of 4 supported languages
2. **Onboarding** → Select role (Learner / Facilitator / Government), enter name and group ID
3. **Role-specific Dashboard** → Personalized dashboard with course catalog, progress, and analytics
4. **Course Player** → Interactive learning content with module navigation, quizzes, and progress tracking
5. **All Courses** → Full course catalog with filtering, search, and difficulty badges

### 2.2 Module-wise Functionality

| Module | Description |
|---|---|
| **Auth / Language Selection** | 4-language selector (Assamese, Bengali, Hindi, English) with animated stats and glassmorphism cards |
| **Auth / Onboarding** | 3-step flow: role selection → name/group entry → welcome celebration. Validates required fields |
| **Student Dashboard** | Personalized greeting with motivational quotes, Today's Focus card, circular progress hero, course grid, milestone timeline, learning streak counter, certificate preview |
| **Facilitator Dashboard** | Emerald-themed UI with SHG management cards, calendar heatmap for activity tracking, activity timeline, weekly session bar charts, stat cards (Total SHGs, Women Trained, Active Learners, Completion Rate) |
| **Government Dashboard** | Executive-level analytics with district performance heatmap, donut charts, YoY comparison bar charts, trend lines, district-level data table with expandable rows |
| **Course Player** | Gradient header, glassmorphism content cards, module sidebar with visual path connections, text/quiz/interactive content rendering, bookmark support, knowledge checks |
| **All Courses** | Full catalog page with search, difficulty filters, course cards with progress badges |

### 2.3 User Roles & Permissions

| Role | Access | Key Capabilities |
|---|---|---|
| **Learner** (`learner`) | Student Dashboard, Course Player, All Courses | Browse courses, complete modules, take quizzes, track personal progress, view milestones and certificates |
| **Facilitator** (`facilitator`) | Facilitator Dashboard | Monitor SHG groups, view training metrics, track activity via heatmap, review weekly session data |
| **Government** (`government`) | Government Dashboard | View district-level analytics, program reach metrics, YoY comparisons, literacy improvement index, completion rates across districts |

> **Note:** There is no backend authentication. Role selection is trust-based during onboarding and persisted via `localStorage`.

### 2.4 Key Features & Logic Flow

- **State persistence** — All auth state (user, userType, language, currentStep, isAuthenticated) persisted to `localStorage` and restored on page load
- **Progress tracking** — Module completion tracked per course with percentage calculation in React Context
- **Multilingual i18n** — Full translation dictionary for 4 languages covering 40+ UI strings; all course titles, descriptions, and milestone names also translated
- **Interactive scenarios** — Configurable slider-based financial scenarios (savings goals, education planning, home fund)
- **Quiz engine** — `SimpleQuiz` and `KnowledgeCheck` components with multiple-choice questions, explanations, and score tracking
- **Celebration system** — `CelebrationModal` triggered on course/module completion with animations
- **Accessibility** — Skip navigation, keyboard shortcuts, reduced motion support (`useReducedMotion` hook), WCAG AAA touch targets (44px minimum)
- **Offline awareness** — `OfflineIndicator` component for network status
- **Error resilience** — `ErrorBoundary` component with graceful recovery and "Clear Data & Refresh" fallback

### 2.5 Inputs, Outputs & System Behavior

| Input | Output |
|---|---|
| Language selection click | Updates global language context, persists to localStorage, advances to onboarding |
| Role selection + name entry | Creates user object, sets userType, persists auth state, navigates to dashboard |
| Course card click | Sets `currentCourse` in context, navigates to CoursePlayer |
| Module completion | Updates progress map, marks module as completed, recalculates course percentage |
| Quiz answer submission | Shows correct/incorrect feedback with explanation, updates score |

### 2.6 Edge Cases & Validations

- **No course selected on course page** → Auto-redirects to dashboard
- **No userType on dashboard/allCourses** → Auto-redirects to onboarding
- **Course step not persisted** → `course` step converts to `dashboard` on localStorage save to avoid orphaned state
- **Corrupted localStorage** → try/catch blocks with fallback to defaults; "Clear Data & Refresh" button on error
- **Render failure** → ErrorBoundary catches component crashes with user-friendly recovery UI
- **150ms validation delay** → Small delay after loading to ensure localStorage restoration completes before state validation

---

## 3. End-to-End Workflow

### 3.1 Step-by-Step Process Flow

```
1. User opens platform → Loading screen (branded splash)
2. LanguageSelection screen renders
3. User selects language (e.g., Assamese)
4. Language persisted → Onboarding screen renders
5. Step 1: User selects role (Learner / Facilitator / Government)
6. Step 2: User enters name + optional Group ID
7. Step 3: Welcome celebration animation
8. User lands on role-specific dashboard
9. [Learner] Browses courses → Clicks course card → CoursePlayer opens
10. [Learner] Navigates modules → Reads content → Takes quiz
11. [Learner] Completes module → Progress updated → Celebration modal
12. [Learner] Can view All Courses, milestones, certificates
13. [Facilitator] Views SHG metrics, heatmap, timeline
14. [Government] Views district analytics, trend lines, comparisons
```

### 3.2 User Journeys

**Learner Journey:**
`Language → Onboarding → Student Dashboard → Today's Focus → Course Player → Module Content → Quiz → Completion Celebration → Back to Dashboard → View Progress`

**Facilitator Journey:**
`Language → Onboarding → Facilitator Dashboard → View Stats → Calendar Heatmap → Activity Timeline → SHG Cards`

**Government Official Journey:**
`Language → Onboarding → Government Dashboard → District Heatmap → Donut Charts → YoY Comparisons → District Table → Trend Lines`

---

## 4. Architecture & Diagrams

### 4.1 Overall System Architecture

```mermaid
graph TB
    subgraph "Browser (Client-Side SPA)"
        A[index.html + Loading Screen] --> B[main.tsx]
        B --> C[AppProvider - React Context]
        C --> D[AppContent - Router Logic]
        
        D --> E[LanguageSelection]
        D --> F[Onboarding]
        D --> G[StudentDashboard]
        D --> H[FacilitatorDashboard]
        D --> I[GovernmentDashboard]
        D --> J[CoursePlayer]
        D --> K[AllCourses]
        
        G --> L[Common Components]
        H --> L
        I --> L
        J --> M[Quiz Components]
    end
    
    subgraph "Persistence"
        C <--> N[localStorage]
    end
    
    subgraph "Static Data"
        O[courses.ts] --> C
        O --> P[translations / milestones / scenarios / stats]
    end
```

### 4.2 Data Flow Diagram

```mermaid
flowchart LR
    A[User Action] --> B[Component Event Handler]
    B --> C[AppContext Setter]
    C --> D[React State Update]
    D --> E[useEffect Hooks]
    E --> F[localStorage Persistence]
    D --> G[UI Re-render]
    
    H[Page Load] --> I[localStorage Read]
    I --> J[State Initialization]
    J --> K[Validation + Redirect Logic]
    K --> G
```

### 4.3 Component Hierarchy

```mermaid
graph TD
    App --> AppProvider
    AppProvider --> AppContent
    AppContent --> LanguageSelection
    AppContent --> Onboarding
    AppContent --> StudentDashboard
    AppContent --> FacilitatorDashboard
    AppContent --> GovernmentDashboard
    AppContent --> CoursePlayer
    AppContent --> AllCourses
    
    StudentDashboard --> DashboardHeader
    StudentDashboard --> StatCard
    StudentDashboard --> CourseCard
    StudentDashboard --> TodaysFocusCard
    StudentDashboard --> ContinueLearningBanner
    StudentDashboard --> StreakCounter
    StudentDashboard --> CelebrationModal
    StudentDashboard --> QuickActionsFAB
    
    CoursePlayer --> ModuleCard
    CoursePlayer --> SimpleQuiz
    CoursePlayer --> KnowledgeCheck
    CoursePlayer --> BookmarkButton
    CoursePlayer --> VideoPlayer
```

---

## 5. Technology Stack

| Layer | Technology | Version |
|---|---|---|
| **Language** | TypeScript | ~5.9.3 |
| **UI Framework** | React | ^19.2.0 |
| **Build Tool** | Vite | ^7.2.4 |
| **Styling** | Tailwind CSS | ^3.4.19 |
| **CSS Animations** | tailwindcss-animate, tw-animate-css | ^1.0.7, ^1.4.0 |
| **Component Library** | shadcn/ui (Radix UI primitives) | Various (59 components) |
| **Motion** | Framer Motion | ^12.29.2 |
| **Icons** | Lucide React | ^0.562.0 |
| **Forms** | React Hook Form + Zod | ^7.70.0 / ^4.3.5 |
| **Charts** | Recharts | ^2.15.4 |
| **Date Handling** | date-fns | ^4.1.0 |
| **Carousel** | Embla Carousel React | ^8.6.0 |
| **Notifications** | Sonner | ^2.0.7 |
| **Drawer** | Vaul | ^1.1.2 |
| **Linting** | ESLint + typescript-eslint | ^9.39.1 |
| **Fonts** | Plus Jakarta Sans, Inter (Google Fonts) | — |
| **Hosting** | Static deployment (Vite build output to `dist/`) | — |

### APIs & Data Sources

- **No backend API** — All data is client-side static data in `src/data/courses.ts`
- **No third-party APIs** — Self-contained frontend PoC
- **No AI/ML models** — Content is manually authored
- **Persistence** — Browser `localStorage` only

---

## 6. Code Structure

### 6.1 Folder Structure

```
shg-app/
├── index.html                    # Entry HTML with branded loading screen & SEO meta
├── package.json                  # Dependencies and scripts
├── vite.config.ts                # Vite config with path aliases (@/ → src/)
├── tailwind.config.js            # Extended Tailwind with custom design system
├── tsconfig.json                 # TypeScript project references
├── tsconfig.app.json             # App TypeScript config
├── tsconfig.node.json            # Node TypeScript config
├── postcss.config.js             # PostCSS + Tailwind
├── eslint.config.js              # ESLint config
├── components.json               # shadcn/ui configuration
├── dist/                         # Production build output
├── public/                       # Static assets
│   └── vite.svg
└── src/
    ├── main.tsx                  # React DOM entry point
    ├── App.tsx                   # Root component with step-based routing
    ├── App.css                   # Global CSS overrides
    ├── index.css                 # Tailwind directives + CSS custom properties
    ├── context/
    │   ├── AppContext.tsx         # Primary global state (auth, courses, progress, navigation)
    │   └── AppContext.SIMPLE.tsx  # Simplified context variant (backup)
    ├── types/
    │   └── index.ts              # TypeScript interfaces (User, Course, Module, Progress, etc.)
    ├── data/
    │   └── courses.ts            # Static data: courses, milestones, scenarios, stats, translations
    ├── hooks/
    │   ├── use-mobile.ts         # Mobile viewport detection
    │   ├── useAnimatedCounter.ts # Animated number counter hook
    │   ├── useIntersectionObserver.ts # Viewport visibility detection
    │   ├── useReducedMotion.ts   # prefers-reduced-motion support
    │   └── useScrollHeader.ts    # Scroll-aware header behavior
    ├── lib/
    │   ├── designTokens.ts       # Comprehensive design token system
    │   ├── motionFeatures.ts     # Framer Motion lazy features
    │   ├── utils.ts              # clsx + tailwind-merge utility
    │   └── animations/           # Animation presets
    ├── components/
    │   ├── auth/
    │   │   ├── LanguageSelection.tsx   # Language picker (4 languages)
    │   │   └── Onboarding.tsx          # Role selection + profile form
    │   ├── dashboard/
    │   │   ├── StudentDashboard.tsx     # Learner dashboard (964 lines)
    │   │   ├── FacilitatorDashboard.tsx # Facilitator dashboard (625 lines)
    │   │   └── GovernmentDashboard.tsx  # Government dashboard (817 lines)
    │   ├── course/
    │   │   ├── CoursePlayer.tsx         # Course content viewer + module nav
    │   │   ├── SimpleQuiz.tsx           # Quiz component with scoring
    │   │   ├── KnowledgeCheck.tsx       # Knowledge assessment component
    │   │   ├── BookmarkButton.tsx       # Course bookmarking
    │   │   └── VideoPlayer.tsx          # Video content player
    │   ├── common/
    │   │   ├── index.ts                 # Barrel export (16 components)
    │   │   ├── AnimatedBackground.tsx   # Floating blob animations
    │   │   ├── DashboardHeader.tsx      # Shared dashboard header
    │   │   ├── StatCard.tsx             # Metric display card
    │   │   ├── SectionHeader.tsx        # Section title component
    │   │   ├── SectionDivider.tsx       # Visual divider
    │   │   ├── CelebrationModal.tsx     # Completion celebrations
    │   │   ├── CertificatePreview.tsx   # Achievement certificate
    │   │   ├── ShareAchievement.tsx     # Social sharing UI
    │   │   ├── ContinueLearningBanner.tsx # Resume learning CTA
    │   │   ├── StreakCounter.tsx         # Learning streak tracker
    │   │   ├── QuickActionsFAB.tsx       # Floating action button
    │   │   ├── EmptyState.tsx           # Empty content placeholder
    │   │   ├── LoadingSkeleton.tsx      # Loading skeleton UI
    │   │   ├── ErrorBoundary.tsx        # Error recovery wrapper
    │   │   ├── OfflineIndicator.tsx     # Network status indicator
    │   │   ├── KeyboardShortcuts.tsx    # Keyboard navigation modal
    │   │   └── SkipNavigation.tsx       # Accessibility skip link
    │   └── ui/                          # 59 shadcn/ui primitives
    │       ├── button.tsx, card.tsx, dialog.tsx, input.tsx, ...
    │       └── (accordion, alert-dialog, avatar, checkbox, etc.)
    └── pages/
        └── AllCourses.tsx               # Full course catalog page
```

### 6.2 Key Modules & Responsibilities

| Module | Responsibility |
|---|---|
| `AppContext.tsx` | Central state management — auth, navigation, language, courses, progress, module selection |
| `courses.ts` | Static data layer — 4 courses (12 modules), 5 milestones, 3 scenarios, facilitator/government stats, 4-language translation dictionary |
| `designTokens.ts` | Design system — gradients, accents, shadows, typography scale, spacing, animations, glassmorphism tokens, accessibility contrast ratios |
| `tailwind.config.js` | Extended Tailwind theme — semantic colors (trust, hope, growth, wisdom), custom animations, premium shadows, glow effects |
| `types/index.ts` | TypeScript interfaces — `User`, `Course`, `Module`, `ContentBlock`, `Progress`, `Milestone`, `FacilitatorStats`, `GovernmentStats`, `ScenarioConfig` |

### 6.3 Configuration & Environment

| Config | Details |
|---|---|
| **Path Aliases** | `@/` maps to `./src` (configured in `vite.config.ts` and `tsconfig.app.json`) |
| **Base URL** | `./` (relative — suitable for static hosting on any path) |
| **Vite Plugins** | `@vitejs/plugin-react`, `kimi-plugin-inspect-react` |
| **PostCSS** | `tailwindcss`, `autoprefixer` |
| **Dark Mode** | Configured via class strategy in Tailwind (`darkMode: ["class"]`) |

---

## 7. Git & Version Control Details

### 7.1 Repository

| Item | Value |
|---|---|
| **Remote URL** | `https://github.com/Ramcharanmaram21k/Skill-wareness.git` |
| **Remote Name** | `origin` |
| **Default Branch** | `main` |
| **Total Commits** | 1 (`cf65881d` — "first commit") |
| **Git Account** | Personal GitHub account (`Ramcharanmaram21k`) |

### 7.2 Branching & Deployment

- **Single branch:** `main` only (no feature branches or release branches)
- **No CI/CD pipeline** configured
- **No deployment** currently — runs locally via `npm run dev` (Vite dev server)
- **Build output:** `dist/` directory (generated via `npm run build`, git-ignored)

---

## 8. Pending Work & Known Gaps

### 8.1 Incomplete Features

| Area | Gap |
|---|---|
| **Backend** | No backend exists — all data is static/hardcoded. No real authentication, database, or API |
| **Course content** | Most modules have empty `content: []` arrays — only "Understanding Money" → "What is Money?" has actual text content |
| **Quiz coverage** | Only one set of quiz questions exists (in CoursePlayer for "Understanding Money"). Other courses have no quizzes |
| **Audio/Video** | `VideoPlayer` component exists but no actual video/audio content is included. `audioUrl` fields are unused |
| **User registration** | No real user accounts — profile data is stored in localStorage only |
| **Database persistence** | All progress resets if localStorage is cleared; no server-side persistence |
| **Search & filtering** | AllCourses page has UI for search/filter but operates on 4 static courses only |
| **Notifications** | Sonner (toast library) is installed but not widely used in the app |
| **Real analytics** | Government/Facilitator dashboards display hardcoded mock data, not real metrics |
| **Offline support** | OfflineIndicator exists but no Service Worker or actual offline data caching is implemented |

### 8.2 Known Issues & Risks

| Issue | Severity | Details |
|---|---|---|
| **No real auth** | High | Role selection is honor-system. Any user can access any dashboard by modifying localStorage |
| **localStorage-only persistence** | High | All user data lost on cache clear. No cross-device sync |
| **No accessibility audit** | Medium | WCAG tokens defined but no formal accessibility testing performed |
| **No unit or integration tests** | Medium | No test framework configured (`vitest` or similar) |
| **Empty course content** | Medium | 11 of 12 modules have no content, limiting the demo's usefulness |
| **AppContext.SIMPLE.tsx** | Low | Dead code — simplified context variant exists but is unused |
| **Hardcoded mock data** | Low | Facilitator and Government stats are static; no mechanism to update |

### 8.3 Dependencies & External Requirements

- **Backend API needed** for production: user auth, course content management, progress sync, analytics aggregation
- **Content creation** required: module text, audio narrations (for multilingual audio support), video lessons
- **Assamese, Bengali, Tamil script fonts** — Google Fonts Noto Sans variants referenced in design tokens but not loaded in `index.html`
- **Hosting decision** pending — static hosting (Vercel, Netlify, S3) or integrated server

---

*Document generated: March 4, 2026*
*Repository: [Skill-wareness](https://github.com/Ramcharanmaram21k/Skill-wareness)*
