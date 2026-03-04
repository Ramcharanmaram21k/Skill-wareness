/**
 * SkipNavigation Component
 * ========================
 * Accessibility component for keyboard users to skip
 * to main content. Essential for WCAG 2.1 compliance.
 */

import React from 'react';

interface SkipNavigationProps {
    /** ID of the main content element */
    mainContentId?: string;
    /** Custom label text */
    label?: string;
}

export const SkipNavigation: React.FC<SkipNavigationProps> = ({
    mainContentId = 'main-content',
    label = 'Skip to main content',
}) => {
    return (
        <a
            href={`#${mainContentId}`}
            className="
        sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 
        focus:z-[100] focus:px-6 focus:py-3 focus:bg-white focus:text-blue-600 
        focus:font-semibold focus:rounded-xl focus:shadow-lg focus:ring-2 
        focus:ring-blue-500 focus:ring-offset-2 focus:outline-none
        transition-all duration-200
      "
        >
            {label}
        </a>
    );
};

export default SkipNavigation;
