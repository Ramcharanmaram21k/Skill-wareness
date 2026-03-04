/**
 * BookmarkButton Component
 * =========================
 * Allows users to bookmark important content blocks
 * for later review and note-taking.
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bookmark, BookmarkCheck, Plus } from 'lucide-react';

interface BookmarkButtonProps {
    /** Content block ID to bookmark */
    contentId: string;
    /** Initial bookmarked state */
    isBookmarked?: boolean;
    /** Callback when bookmark state changes */
    onToggle?: (isBookmarked: boolean) => void;
    /** Compact mode */
    compact?: boolean;
    /** Additional class names */
    className?: string;
}

export const BookmarkButton: React.FC<BookmarkButtonProps> = ({
    contentId,
    isBookmarked: initialBookmarked = false,
    onToggle,
    compact = false,
    className = '',
}) => {
    const [isBookmarked, setIsBookmarked] = useState(initialBookmarked);
    const [showTooltip, setShowTooltip] = useState(false);

    const handleToggle = () => {
        const newState = !isBookmarked;
        setIsBookmarked(newState);
        setShowTooltip(true);
        onToggle?.(newState);

        // Hide tooltip after 2 seconds
        setTimeout(() => setShowTooltip(false), 2000);

        // Save to localStorage
        const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
        if (newState) {
            bookmarks.push(contentId);
        } else {
            const index = bookmarks.indexOf(contentId);
            if (index > -1) bookmarks.splice(index, 1);
        }
        localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    };

    return (
        <div className={`relative inline-block ${className}`}>
            <motion.button
                onClick={handleToggle}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`
                    group relative flex items-center gap-2
                    ${compact ? 'p-2' : 'px-4 py-2.5'}
                    rounded-xl transition-all duration-300 focus-ring
                    min-h-[44px] min-w-[44px]
                    ${
                        isBookmarked
                            ? 'bg-amber-50 text-amber-600 hover:bg-amber-100 border-2 border-amber-200'
                            : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border-2 border-gray-200'
                    }
                `}
                type="button"
                aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
                aria-pressed={isBookmarked}
            >
                <AnimatePresence mode="wait">
                    {isBookmarked ? (
                        <motion.div
                            key="bookmarked"
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 180 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                        >
                            <BookmarkCheck className={`${compact ? 'w-5 h-5' : 'w-5 h-5'} fill-current`} />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="not-bookmarked"
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 180 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                        >
                            <Bookmark className={`${compact ? 'w-5 h-5' : 'w-5 h-5'}`} />
                        </motion.div>
                    )}
                </AnimatePresence>

                {!compact && (
                    <span className="text-sm font-semibold">
                        {isBookmarked ? 'Bookmarked' : 'Bookmark'}
                    </span>
                )}
            </motion.button>

            {/* Tooltip feedback */}
            <AnimatePresence>
                {showTooltip && (
                    <motion.div
                        initial={{ opacity: 0, y: 5, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 5, scale: 0.9 }}
                        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-gray-900 text-white text-xs font-medium rounded-lg whitespace-nowrap shadow-xl"
                        role="status"
                        aria-live="polite"
                    >
                        {isBookmarked ? '✓ Saved to bookmarks' : 'Bookmark removed'}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900" />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default BookmarkButton;
