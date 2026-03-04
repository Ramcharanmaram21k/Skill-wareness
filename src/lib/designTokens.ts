/**
 * Premium Education Design System - Design Tokens
 * ================================================
 * A comprehensive design token system for world-class educational UI
 */

// Dashboard-specific gradients for visual differentiation
export const dashboardGradients = {
    student: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 50%, #8b5cf6 100%)',
    facilitator: 'linear-gradient(135deg, #10b981 0%, #14b8a6 50%, #06b6d4 100%)',
    government: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 50%, #6d28d9 100%)',
} as const;

// Tailwind class versions for gradients
export const dashboardGradientClasses = {
    student: 'from-blue-500 via-indigo-500 to-purple-500',
    facilitator: 'from-emerald-500 via-teal-500 to-cyan-500',
    government: 'from-purple-500 via-violet-500 to-indigo-600',
} as const;

// Accent colors per dashboard
export const dashboardAccents = {
    student: {
        primary: '#3b82f6',
        secondary: '#8b5cf6',
        light: '#eff6ff',
        glow: 'rgba(59, 130, 246, 0.3)',
    },
    facilitator: {
        primary: '#10b981',
        secondary: '#06b6d4',
        light: '#ecfdf5',
        glow: 'rgba(16, 185, 129, 0.3)',
    },
    government: {
        primary: '#8b5cf6',
        secondary: '#6d28d9',
        light: '#f5f3ff',
        glow: 'rgba(139, 92, 246, 0.3)',
    },
} as const;

// Premium shadow system
export const shadows = {
    card: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 10px 15px -3px rgba(0, 0, 0, 0.08)',
    cardHover: '0 20px 40px -12px rgba(0, 0, 0, 0.15)',
    glow: {
        blue: '0 0 40px rgba(59, 130, 246, 0.3)',
        emerald: '0 0 40px rgba(16, 185, 129, 0.3)',
        purple: '0 0 40px rgba(139, 92, 246, 0.3)',
        amber: '0 0 40px rgba(245, 158, 11, 0.3)',
    },
    floating: '0 25px 80px -12px rgba(0, 0, 0, 0.25)',
} as const;

// Animation timings
export const transitions = {
    fast: '150ms',
    base: '300ms',
    slow: '500ms',
    slowest: '800ms',
} as const;

// Premium easing functions
export const easings = {
    premium: [0.16, 1, 0.3, 1] as const,
    bounce: [0.68, -0.55, 0.265, 1.55] as const,
    smooth: [0.4, 0, 0.2, 1] as const,
    spring: { type: 'spring', stiffness: 200, damping: 20 } as const,
} as const;

// Typography scale - Optimized for Indian audiences & regional scripts
export const typography = {
    hero: {
        size: 'text-4xl md:text-5xl lg:text-6xl', // Slightly reduced for better hierarchy
        weight: 'font-black', // Stronger for impact
        leading: 'leading-[1.15]', // Tighter for headlines
        tracking: 'tracking-tight', // -0.02em for premium feel
    },
    sectionTitle: {
        size: 'text-2xl md:text-3xl lg:text-4xl',
        weight: 'font-bold', // Kept bold (700)
        leading: 'leading-snug',
        tracking: 'tracking-tight',
    },
    cardTitle: {
        size: 'text-lg md:text-xl',
        weight: 'font-semibold', // 600
        leading: 'leading-normal',
    },
    body: {
        size: 'text-base md:text-lg', // Bumped to 18px on desktop for readability
        weight: 'font-normal',
        leading: 'leading-relaxed', // 1.625 - good for Devanagari
    },
    bodyLarge: {
        size: 'text-lg', // For important body text
        weight: 'font-normal',
        leading: 'leading-relaxed',
    },
    caption: {
        size: 'text-sm',
        weight: 'font-semibold', // Changed from medium to 600 for visibility
        leading: 'leading-normal',
    },
    small: {
        size: 'text-xs',
        weight: 'font-medium',
        leading: 'leading-normal',
    },
} as const;

// Spacing scale (multipliers of 4px base)
export const spacing = {
    section: 'py-16 md:py-20 lg:py-24',
    container: 'px-4 sm:px-6 lg:px-8',
    cardPadding: 'p-6 md:p-8',
    gap: {
        xs: 'gap-2',
        sm: 'gap-4',
        md: 'gap-6',
        lg: 'gap-8',
        xl: 'gap-12',
    },
} as const;

// Border radius scale
export const borderRadius = {
    sm: 'rounded-lg',
    md: 'rounded-xl',
    lg: 'rounded-2xl',
    xl: 'rounded-3xl',
    full: 'rounded-full',
} as const;

// Animation variants for Framer Motion
export const motionVariants = {
    fadeIn: {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.6, ease: easings.premium } },
    },
    slideUp: {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easings.premium } },
    },
    slideInLeft: {
        hidden: { opacity: 0, x: -40 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: easings.premium } },
    },
    slideInRight: {
        hidden: { opacity: 0, x: 40 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: easings.premium } },
    },
    scaleIn: {
        hidden: { opacity: 0, scale: 0.9 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: easings.premium } },
    },
    stagger: {
        visible: { transition: { staggerChildren: 0.1 } },
    },
} as const;

// Z-index scale
export const zIndex = {
    background: -1,
    base: 0,
    card: 10,
    sticky: 20,
    overlay: 30,
    modal: 40,
    toast: 50,
    tooltip: 60,
} as const;

// Touch Targets - WCAG 2.1 AAA Compliant
export const touchTargets = {
    min: '44px',        // Minimum for accessibility
    comfortable: '48px', // Recommended default
    large: '56px',      // For primary CTAs
} as const;

// Font Families - Multilingual support
export const fontFamilies = {
    sans: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    devanagari: "'Noto Sans Devanagari', 'Plus Jakarta Sans', sans-serif",
    bengali: "'Noto Sans Bengali', 'Plus Jakarta Sans', sans-serif",
    tamil: "'Noto Sans Tamil', 'Plus Jakarta Sans', sans-serif",
} as const;

// Contrast Ratios - WCAG AAA
export const contrast = {
    // Text on background
    normalText: 7,      // AAA for normal text
    largeText: 4.5,     // AAA for large text (18pt+)
    uiComponents: 3,    // Minimum for UI components
} as const;

// Secondary Color Palette - Emotional storytelling
export const emotionalColors = {
    success: {
        DEFAULT: '#10b981', // emerald-500
        light: '#d1fae5',   // emerald-100
        glow: 'rgba(16, 185, 129, 0.25)',
    },
    warning: {
        DEFAULT: '#f59e0b', // amber-500
        light: '#fef3c7',   // amber-100
        glow: 'rgba(245, 158, 11, 0.25)',
    },
    error: {
        DEFAULT: '#ef4444', // red-500
        light: '#fee2e2',   // red-100
        glow: 'rgba(239, 68, 68, 0.25)',
    },
    info: {
        DEFAULT: '#06b6d4', // cyan-500
        light: '#cffafe',   // cyan-100
        glow: 'rgba(6, 182, 212, 0.25)',
    },
    trust: {
        DEFAULT: '#0F172A', // Deep navy
        light: '#F1F5F9',   // slate-100
    },
    community: {
        DEFAULT: '#E07A5F', // Warm terracotta
        light: '#FFF1EE',
        glow: 'rgba(224, 122, 95, 0.25)',
    },
} as const;

// Difficulty Colors - Course categorization
export const difficultyColors = {
    beginner: {
        gradient: 'from-emerald-500 to-teal-500',
        solid: '#10b981',
        bg: 'bg-emerald-50',
        text: 'text-emerald-700',
    },
    intermediate: {
        gradient: 'from-amber-500 to-orange-500',
        solid: '#f59e0b',
        bg: 'bg-amber-50',
        text: 'text-amber-700',
    },
    advanced: {
        gradient: 'from-rose-500 to-pink-500',
        solid: '#f43f5e',
        bg: 'bg-rose-50',
        text: 'text-rose-700',
    },
} as const;

// Glassmorphism Tokens
export const glass = {
    light: {
        bg: 'rgba(255, 255, 255, 0.7)',
        border: 'rgba(255, 255, 255, 0.5)',
        blur: 'blur(20px)',
    },
    medium: {
        bg: 'rgba(255, 255, 255, 0.5)',
        border: 'rgba(255, 255, 255, 0.3)',
        blur: 'blur(12px)',
    },
    dark: {
        bg: 'rgba(0, 0, 0, 0.3)',
        border: 'rgba(255, 255, 255, 0.1)',
        blur: 'blur(20px)',
    },
} as const;

export type DashboardType = keyof typeof dashboardGradients;
