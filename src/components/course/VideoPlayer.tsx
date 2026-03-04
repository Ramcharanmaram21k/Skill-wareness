/**
 * VideoPlayer Component
 * ======================
 * Simple, responsive video player for course lessons.
 */

import React from 'react';
import { motion } from 'framer-motion';
import { PlayCircle } from 'lucide-react';

interface VideoPlayerProps {
    /** Video source URL */
    src: string;
    /** Video title */
    title?: string;
    /** Additional class names */
    className?: string;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
    src,
    title = 'Lesson Video',
    className = '',
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`bg-white rounded-2xl overflow-hidden shadow-lg shadow-gray-100/50 border border-gray-100 ${className}`}
        >
            {/* Header */}
            <div className="px-6 pt-6 pb-3 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                        <PlayCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900 text-lg">Video Lesson</h3>
                        <p className="text-sm text-gray-600">{title}</p>
                    </div>
                </div>
            </div>

            {/* Video Container */}
            <div className="p-6">
                <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-xl bg-black">
                    <video
                        className="w-full h-full object-contain"
                        controls
                        preload="metadata"
                        aria-label={title}
                    >
                        <source src={src} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>

                {/* Helper text */}
                <p className="text-sm text-gray-500 mt-4 text-center">
                    Watch the video to learn key concepts about money management
                </p>
            </div>
        </motion.div>
    );
};

export default VideoPlayer;
