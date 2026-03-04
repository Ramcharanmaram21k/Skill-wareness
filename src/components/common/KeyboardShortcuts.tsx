/**
 * KeyboardShortcuts Component
 * ============================
 * Shows available keyboard shortcuts in a modal.
 * Helps with accessibility and power user efficiency.
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Keyboard, X } from 'lucide-react';

interface Shortcut {
    keys: string[];
    description: string;
    category: string;
}

const shortcuts: Shortcut[] = [
    { keys: ['Tab'], description: 'Navigate between elements', category: 'Navigation' },
    { keys: ['Shift', 'Tab'], description: 'Navigate backwards', category: 'Navigation' },
    { keys: ['Enter'], description: 'Activate button or link', category: 'Navigation' },
    { keys: ['Space'], description: 'Activate button', category: 'Navigation' },
    { keys: ['Esc'], description: 'Close modal or menu', category: 'Navigation' },
    { keys: ['?'], description: 'Show keyboard shortcuts', category: 'Help' },
    { keys: ['Arrow Keys'], description: 'Navigate sliders and options', category: 'Interaction' },
    { keys: ['Home'], description: 'Go to start of slider', category: 'Interaction' },
    { keys: ['End'], description: 'Go to end of slider', category: 'Interaction' },
];

export const KeyboardShortcuts: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            // Open with ? key
            if (e.key === '?' && !e.metaKey && !e.ctrlKey) {
                e.preventDefault();
                setIsOpen(true);
            }
            // Close with Escape
            if (e.key === 'Escape' && isOpen) {
                setIsOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [isOpen]);

    const categories = Array.from(new Set(shortcuts.map(s => s.category)));

    return (
        <>
            {/* Help button */}
            <motion.button
                onClick={() => setIsOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="fixed bottom-32 left-4 w-12 h-12 rounded-full bg-gray-800 text-white shadow-xl hover:shadow-2xl transition-shadow z-40 flex items-center justify-center focus-ring"
                aria-label="Show keyboard shortcuts (Press ? key)"
                type="button"
            >
                <Keyboard className="w-5 h-5" />
            </motion.button>

            {/* Modal */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
                        >
                            {/* Modal content */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                onClick={(e) => e.stopPropagation()}
                                className="relative bg-white rounded-3xl p-8 shadow-2xl max-w-2xl w-[calc(100%-2rem)] max-h-[80vh] overflow-y-auto"
                                role="dialog"
                                aria-modal="true"
                                aria-labelledby="shortcuts-title"
                            >
                                {/* Close button */}
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors focus-ring"
                                    aria-label="Close"
                                    type="button"
                                >
                                    <X className="w-5 h-5 text-gray-500" />
                                </button>

                                {/* Header */}
                                <div className="mb-6">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                                            <Keyboard className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h2 id="shortcuts-title" className="text-2xl font-black text-gray-900">
                                                Keyboard Shortcuts
                                            </h2>
                                            <p className="text-sm text-gray-600">Navigate faster with your keyboard</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Shortcuts by category */}
                                {categories.map((category, catIndex) => (
                                    <motion.div
                                        key={category}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: catIndex * 0.1 }}
                                        className="mb-6 last:mb-0"
                                    >
                                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
                                            {category}
                                        </h3>
                                        <div className="space-y-2">
                                            {shortcuts
                                                .filter(s => s.category === category)
                                                .map((shortcut, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                                                    >
                                                        <span className="text-gray-700 font-medium">
                                                            {shortcut.description}
                                                        </span>
                                                        <div className="flex gap-2">
                                                            {shortcut.keys.map((key, i) => (
                                                                <kbd
                                                                    key={i}
                                                                    className="px-3 py-1.5 bg-white border-2 border-gray-300 rounded-lg text-sm font-bold text-gray-800 shadow-sm min-w-[40px] text-center"
                                                                >
                                                                    {key}
                                                                </kbd>
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                        </div>
                                    </motion.div>
                                ))}

                                {/* Tip */}
                                <div className="mt-6 pt-6 border-t border-gray-200">
                                    <p className="text-sm text-gray-600 text-center">
                                        <span className="font-semibold">Pro tip:</span> Press{' '}
                                        <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-xs font-bold mx-1">
                                            ?
                                        </kbd>{' '}
                                        anytime to see these shortcuts
                                    </p>
                                </div>
                            </motion.div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default KeyboardShortcuts;
