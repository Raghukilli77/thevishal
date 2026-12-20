import { AnimatePresence, motion } from 'framer-motion';

/**
 * ModeTransitionOverlay
 *
 * - Classical -> Anime: White world glitches, colour drains, neon light sweeps,
 *   a horizontal scanline passes over, and the Anime interface materialises (~1.5s).
 * - Anime -> Classical: Quick reverse "power down" into crisp white (~0.75s).
 */
export function ModeTransitionOverlay({ transitionState, reducedMotion }) {
  if (!transitionState) return null;
  const { targetMode } = transitionState;

  return (
    <AnimatePresence>
      {targetMode === 'anime' ? (
        <motion.div
          key="to-anime"
          className="mode-transition mode-transition--to-anime"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.25 : 0.35 }}
          aria-hidden="true"
        >
          {!reducedMotion && (
            <>
              <motion.div
                className="mode-transition__drain"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.9, 1] }}
                transition={{ duration: 0.7, ease: 'easeInOut' }}
              />
              <motion.div
                className="mode-transition__glitch-bars"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0.85, 0] }}
                transition={{ duration: 0.9, times: [0, 0.2, 0.65, 1] }}
              />
              <motion.div
                className="mode-transition__neon-sweep"
                initial={{ x: '-110%' }}
                animate={{ x: '110%' }}
                transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.div
                className="mode-transition__scanline"
                initial={{ y: '-10%' }}
                animate={{ y: '110%' }}
                transition={{ duration: 0.85, delay: 0.28, ease: 'linear' }}
              />
              <motion.div
                className="mode-transition__hud-flash"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: [0, 1, 1, 0], scale: [0.96, 1, 1, 1.03] }}
                transition={{ duration: 1.35, times: [0, 0.3, 0.75, 1] }}
              >
                <span>INITIALIZING VIRTUAL CITY // VISHAL</span>
              </motion.div>
            </>
          )}
        </motion.div>
      ) : (
        <motion.div
          key="to-classical"
          className="mode-transition mode-transition--to-classical"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.45 }}
          aria-hidden="true"
        >
          {!reducedMotion && (
            <motion.div
              className="mode-transition__powerdown"
              initial={{ scaleY: 1, opacity: 0.95 }}
              animate={{ scaleY: [1, 0.02, 0], opacity: [0.95, 1, 0] }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
