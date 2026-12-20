import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FastForward } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SoundToggle } from '../components/shared/SoundToggle';
import { soundManager } from '../audio/soundManager';
import './intro.css';

const INTRO_SESSION_KEY = 'vishal_intro_seen';

/**
 * Cinematic Opening Sequence & Dual-World Selection Stage
 *
 * Scene 1 (0 - 2.6s): Complete darkness + "EVERY PERSON HAS A STORY."
 * Scene 2 (2.6 - 5.4s): World splits along a glowing seam
 * Scene 3 (5.4 - 9.2s): "ONE IDENTITY." (Classical) / "TWO WORLDS." (Anime)
 * Scene 4 (9.2s+): Interactive rounded-panel world selection matching reference
 */
export function IntroSequence({ onSelectWorld, reducedMotion, forceSelection = false }) {
  const shouldSkipImmediately =
    forceSelection ||
    reducedMotion ||
    (typeof window !== 'undefined' && sessionStorage.getItem(INTRO_SESSION_KEY) === '1');

  const [scene, setScene] = useState(shouldSkipImmediately ? 4 : 1);
  const [hoveredWorld, setHoveredWorld] = useState(null);
  const [classicalSpot, setClassicalSpot] = useState({ x: 50, y: 50 });
  const [animeTilt, setAnimeTilt] = useState({ x: 0, y: 0 });
  const animeCardRef = useRef(null);

  useEffect(() => {
    if (shouldSkipImmediately) {
      setScene(4);
      return;
    }

    const t1 = setTimeout(() => setScene(2), 2600);
    const t2 = setTimeout(() => setScene(3), 5300);
    const t3 = setTimeout(() => {
      setScene(4);
      try {
        sessionStorage.setItem(INTRO_SESSION_KEY, '1');
      } catch {
        // Ignore
      }
    }, 9300);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [shouldSkipImmediately]);

  const handleSkip = () => {
    soundManager.playClick();
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore
    }
    setScene(4);
  };

  const handleSelect = (mode) => {
    soundManager.playTransition(mode);
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore
    }
    onSelectWorld(mode);
  };

  const handleClassicalMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setClassicalSpot({ x, y });
  };

  const handleAnimeMouseMove = (e) => {
    if (reducedMotion || !animeCardRef.current) return;
    const rect = animeCardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setAnimeTilt({ x: nx * 18, y: ny * 14 });
  };

  return (
    <div className="intro-root">
      <div className="intro-topbar">
        <SoundToggle variant="dark" />
        {scene < 4 && (
          <button type="button" onClick={handleSkip} className="intro-skip-btn">
            <FastForward size={13} aria-hidden="true" />
            <span>Skip Intro</span>
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {scene === 1 && (
          <motion.section
            key="scene-1"
            className="intro-scene-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            aria-label="Opening title"
          >
            <motion.p
              className="intro-story-line"
              initial={{ opacity: 0, letterSpacing: '0.52em' }}
              animate={{ opacity: [0, 1, 1, 0], letterSpacing: '0.42em' }}
              transition={{ duration: 2.5, times: [0, 0.28, 0.78, 1], ease: 'easeOut' }}
            >
              EVERY PERSON HAS A STORY.
            </motion.p>
          </motion.section>
        )}

        {(scene === 2 || scene === 3) && (
          <motion.section
            key="scene-2-3"
            className="intro-split-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65 }}
            aria-label="Two worlds reveal"
          >
            {/* Classical Half */}
            <motion.div
              className="intro-split-half intro-split-half--classical"
              initial={{ clipPath: 'inset(0 50% 0 50%)' }}
              animate={{ clipPath: 'inset(0 0% 0 0%)' }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="intro-split-fragments intro-split-fragments--classical" aria-hidden="true">
                <span>STRATEGY</span>
                <span>GROWTH</span>
                <span>RESEARCH</span>
              </div>
            </motion.div>

            {/* Anime Half */}
            <motion.div
              className="intro-split-half intro-split-half--anime"
              initial={{ clipPath: 'inset(0 50% 0 50%)' }}
              animate={{ clipPath: 'inset(0 0% 0 0%)' }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="intro-split-fragments intro-split-fragments--anime" aria-hidden="true">
                <span>SYS.ONLINE // オンライン</span>
                <span>VIRTUAL CITY // 接続中</span>
                <span>UNIT: VISHAL // ユーザー</span>
              </div>
              <div className="anime-preview__scanlines" aria-hidden="true" />
            </motion.div>

            {/* Glowing Seam */}
            <motion.div
              className="intro-split-seam"
              initial={{ opacity: 0, scaleY: 0 }}
              animate={{ opacity: 1, scaleY: 1 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              aria-hidden="true"
            />

            {/* Scene 3: Main Statement */}
            {scene === 3 && (
              <div className="intro-statement-layer">
                <div className="intro-statement-half intro-statement-half--left">
                  <motion.span
                    className="intro-statement-word intro-statement-word--classical"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  >
                    ONE IDENTITY.
                  </motion.span>
                </div>
                <div className="intro-statement-half intro-statement-half--right">
                  <motion.span
                    className="intro-statement-word intro-statement-word--anime"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    TWO WORLDS.
                  </motion.span>
                </div>
              </div>
            )}
          </motion.section>
        )}

        {scene === 4 && (
          <motion.main
            key="scene-4"
            id="main-content"
            className="selection-stage"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65 }}
          >
            <header className="selection-header">
              <p className="selection-kicker">ONE IDENTITY. TWO WORLDS.</p>
              <h1 className="selection-title">
                {PORTFOLIO_DATA.owner.name} — Choose Your Experience
              </h1>
            </header>

            <div className="selection-grid" role="group" aria-label="Portfolio experience selection">
              {/* 01. Classical Mode */}
              <div
                className={`world-column ${
                  hoveredWorld === 'classical'
                    ? 'world-column--expanded'
                    : hoveredWorld === 'anime'
                    ? 'world-column--dimmed'
                    : ''
                }`}
              >
                <button
                  type="button"
                  className="world-card world-card--classical"
                  onClick={() => handleSelect('classical')}
                  onMouseEnter={() => setHoveredWorld('classical')}
                  onMouseLeave={() => setHoveredWorld(null)}
                  onFocus={() => setHoveredWorld('classical')}
                  onBlur={() => setHoveredWorld(null)}
                  onMouseMove={handleClassicalMouseMove}
                  aria-label="Enter 01. Classical Mode — Professional Editorial Experience"
                >
                  <div className="classical-preview">
                    <div
                      className="classical-preview__spotlight"
                      style={{
                        background: `radial-gradient(circle 320px at ${classicalSpot.x}% ${classicalSpot.y}%, rgba(255,255,255,0.95), transparent 70%)`,
                      }}
                      aria-hidden="true"
                    />
                    <div className="classical-preview__nav" aria-hidden="true">
                      <span>VISHAL BONDU</span>
                      <div className="classical-preview__nav-links">
                        <span>About</span>
                        <span>Projects</span>
                        <span>Contact</span>
                      </div>
                    </div>

                    <div className="classical-preview__body">
                      <span className="classical-preview__label">CLASSICAL EXPERIENCE</span>
                      <h2 className="classical-preview__headline">
                        STRATEGY.
                        <br />
                        SEARCH.
                        <br />
                        GROWTH.
                      </h2>
                      <p className="classical-preview__sub">
                        {PORTFOLIO_DATA.owner.tagline}
                      </p>
                      <span className="classical-preview__cta">
                        Enter Classical <ArrowUpRight size={15} aria-hidden="true" />
                      </span>
                    </div>

                    <div className="classical-preview__footer" aria-hidden="true">
                      <span>BBA Digital Marketing · Aditya University</span>
                      <span>Editorial Mode</span>
                    </div>
                  </div>
                </button>
                <p className="world-caption">01. Classical Mode</p>
              </div>

              {/* 02. Anime Mode */}
              <div
                className={`world-column ${
                  hoveredWorld === 'anime'
                    ? 'world-column--expanded'
                    : hoveredWorld === 'classical'
                    ? 'world-column--dimmed'
                    : ''
                }`}
              >
                <button
                  ref={animeCardRef}
                  type="button"
                  className="world-card world-card--anime"
                  onClick={() => handleSelect('anime')}
                  onMouseEnter={() => setHoveredWorld('anime')}
                  onMouseLeave={() => {
                    setHoveredWorld(null);
                    setAnimeTilt({ x: 0, y: 0 });
                  }}
                  onFocus={() => setHoveredWorld('anime')}
                  onBlur={() => setHoveredWorld(null)}
                  onMouseMove={handleAnimeMouseMove}
                  aria-label="Enter 02. Anime Mode — Virtual City Interactive Experience"
                >
                  <div className="anime-preview">
                    {/* Parallax HUD wall */}
                    <div
                      className="anime-preview__hud-wall"
                      style={{
                        transform: reducedMotion
                          ? 'none'
                          : `translate3d(${-animeTilt.x}px, ${-animeTilt.y}px, 0)`,
                        transition: 'transform 0.18s ease-out',
                      }}
                      aria-hidden="true"
                    >
                      <div className="anime-preview__hud-tile" style={{ top: '12%', left: '6%', width: '130px' }}>
                        <div>SYS // オンライン</div>
                        <div className="anime-preview__hazard" style={{ marginTop: 4 }} />
                      </div>
                      <div
                        className="anime-preview__hud-tile anime-preview__hud-tile--purple"
                        style={{ top: '16%', right: '7%', width: '140px' }}
                      >
                        <div>USER POINT: 98.4</div>
                        <div>接続中 // TOKYO-NET</div>
                      </div>
                      <div
                        className="anime-preview__hud-tile anime-preview__hud-tile--red"
                        style={{ bottom: '18%', left: '7%', width: '125px' }}
                      >
                        <div>ミッション // ACTIVE</div>
                        <div>ACCESS GRANTED</div>
                      </div>
                      <div className="anime-preview__hud-tile" style={{ bottom: '16%', right: '6%', width: '135px' }}>
                        <div>SEO // SEMRUSH</div>
                        <div>システム稼働中</div>
                      </div>
                    </div>

                    <div className="anime-preview__scanlines" aria-hidden="true" />
                    <div className="anime-preview__vignette" aria-hidden="true" />

                    {/* Red Pill Nav */}
                    <div className="anime-preview__nav" aria-hidden="true">
                      <span className="anime-preview__pill anime-preview__pill--active">EXPLORE</span>
                      <span className="anime-preview__pill">WORKS</span>
                      <span className="anime-preview__pill">ABOUT</span>
                    </div>

                    {/* Central Billboard + Avatars + Red Mascot */}
                    <div
                      className="anime-preview__center"
                      style={{
                        transform: reducedMotion
                          ? 'none'
                          : `translate3d(${animeTilt.x * 0.45}px, ${animeTilt.y * 0.45}px, 0)`,
                        transition: 'transform 0.18s ease-out',
                      }}
                    >
                      <span className="anime-preview__label">ANIME EXPERIENCE</span>
                      <div className="anime-preview__billboard">
                        <h2 className="anime-preview__title">{PORTFOLIO_DATA.owner.displayTitle}</h2>
                      </div>
                      <div className="anime-preview__portraits" aria-hidden="true">
                        <img
                          src="/anime/vishal-avatar.jpg"
                          alt=""
                          className="anime-preview__avatar"
                          loading="lazy"
                          decoding="async"
                        />
                        <img
                          src="/anime/red-mascot.jpg"
                          alt=""
                          className="anime-preview__mascot"
                          loading="lazy"
                          decoding="async"
                        />
                        <img
                          src="/anime/companion-avatar.jpg"
                          alt=""
                          className="anime-preview__avatar"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>

                    <div className="anime-preview__footer" aria-hidden="true">
                      <span>VIRTUAL CITY // 3D HUD</span>
                      <span>ENTER SYSTEM &gt;&gt;</span>
                    </div>
                  </div>
                </button>
                <p className="world-caption">02. Anime Mode</p>
              </div>
            </div>

            <footer className="selection-credit">
              Developed by{' '}
              <a
                href={PORTFOLIO_DATA.developer.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {PORTFOLIO_DATA.developer.name}
              </a>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
