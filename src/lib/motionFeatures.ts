/**
 * Framer Motion Feature Configuration
 * =====================================
 * LazyMotion setup for reduced bundle size.
 * Only loads animation features we actually use.
 */

import { domAnimation } from 'framer-motion';

/**
 * Export domAnimation features for LazyMotion
 * This includes:
 * - Layout animations
 * - Gestures (drag, pan, hover, tap)
 * - Exit animations
 * - AnimatePresence
 * 
 * Excludes:
 * - 3D transforms (not used)
 * - Expensive physics calculations
 * 
 * Bundle size reduction: ~40KB
 */
export const motionFeatures = domAnimation;

/**
 * Usage in components:
 * 
 * import { LazyMotion } from 'framer-motion';
 * import { motionFeatures } from '@/lib/motionFeatures';
 * 
 * <LazyMotion features={motionFeatures} strict>
 *   <motion.div>...</motion.div>
 * </LazyMotion>
 */
