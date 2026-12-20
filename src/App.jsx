import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { PORTFOLIO_DATA } from './data/portfolio';
import { useMode } from './hooks/useMode';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useScrollAnchor } from './hooks/useScrollAnchor';
import { soundManager } from './audio/soundManager';
import { SkipLink } from './components/shared/SkipLink';
import { ModeTransitionOverlay } from './components/shared/ModeTransitionOverlay';
import { IntroSequence } from './intro/IntroSequence';

const ClassicalPortfolio = lazy(() => import('./modes/classical/ClassicalPortfolio'));
const AnimePortfolio = lazy(() => import('./modes/anime/AnimePortfolio'));

function PortfolioRouter() {
  const location = useLocation();
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const { persistMode } = useMode();
  const { activeSection, scrollToSection } = useScrollAnchor(reducedMotion);

  const [forceSelection, setForceSelection] = useState(false);
  const [transitionState, setTransitionState] = useState(null);
  const [pendingAnchor, setPendingAnchor] = useState(null);

  // Update document title per route
  useEffect(() => {
    if (location.pathname.startsWith('/anime')) {
      document.title = `${PORTFOLIO_DATA.owner.name} — Anime Mode | Virtual City Portfolio`;
    } else if (location.pathname.startsWith('/classical')) {
      document.title = `${PORTFOLIO_DATA.owner.name} — Classical Mode | Digital Marketing Portfolio`;
    } else {
      document.title = `${PORTFOLIO_DATA.owner.name} — One Identity. Two Worlds.`;
    }
  }, [location.pathname]);

  // Restore scroll anchor after mode switch
  useEffect(() => {
    if (!pendingAnchor) return;
    const timer = setTimeout(() => {
      scrollToSection(pendingAnchor);
      setPendingAnchor(null);
    }, 120);
    return () => clearTimeout(timer);
  }, [location.pathname, pendingAnchor, scrollToSection]);

  const handleSelectWorld = useCallback(
    (mode) => {
      persistMode(mode);
      if (mode === 'anime') {
        setTransitionState({ targetMode: 'anime' });
        const delay = reducedMotion ? 220 : 1250;
        setTimeout(() => {
          navigate('/anime');
          setTimeout(() => setTransitionState(null), 260);
        }, delay);
      } else {
        navigate('/classical');
      }
    },
    [navigate, persistMode, reducedMotion]
  );

  const handleSwitchMode = useCallback(
    (targetMode, currentAnchor = 'hero') => {
      persistMode(targetMode);
      soundManager.playTransition(targetMode);
      setPendingAnchor(currentAnchor);
      setTransitionState({ targetMode });

      const switchDelay =
        targetMode === 'anime'
          ? reducedMotion
            ? 200
            : 1300
          : reducedMotion
          ? 180
          : 520;

      setTimeout(() => {
        navigate(`/${targetMode}`);
        setTimeout(() => setTransitionState(null), 260);
      }, switchDelay);
    },
    [navigate, persistMode, reducedMotion]
  );

  const handleSwitchWorld = useCallback(() => {
    setForceSelection(true);
    navigate('/');
  }, [navigate]);

  return (
    <>
      <SkipLink />
      <ModeTransitionOverlay transitionState={transitionState} reducedMotion={reducedMotion} />

      <Routes>
        <Route
          path="/"
          element={
            <IntroSequence
              onSelectWorld={handleSelectWorld}
              reducedMotion={reducedMotion}
              forceSelection={forceSelection}
            />
          }
        />
        <Route
          path="/classical"
          element={
            <Suspense
              fallback={
                <div
                  style={{
                    minHeight: '100vh',
                    display: 'grid',
                    placeItems: 'center',
                    background: '#f7f7f7',
                    color: '#0b0b0b',
                    fontFamily: 'var(--font-mono)',
                    letterSpacing: '0.16em',
                  }}
                >
                  LOADING CLASSICAL MODE...
                </div>
              }
            >
              <ClassicalPortfolio
                activeSection={activeSection}
                scrollToSection={scrollToSection}
                onSwitchToAnime={(anchor) => handleSwitchMode('anime', anchor)}
                onSwitchWorld={handleSwitchWorld}
                reducedMotion={reducedMotion}
              />
            </Suspense>
          }
        />
        <Route
          path="/anime"
          element={
            <Suspense
              fallback={
                <div
                  style={{
                    minHeight: '100vh',
                    display: 'grid',
                    placeItems: 'center',
                    background: '#03030a',
                    color: '#00f0ff',
                    fontFamily: 'var(--font-mono)',
                    letterSpacing: '0.2em',
                  }}
                >
                  LOADING VIRTUAL CITY...
                </div>
              }
            >
              <AnimePortfolio
                activeSection={activeSection}
                scrollToSection={scrollToSection}
                onSwitchToClassical={(anchor) => handleSwitchMode('classical', anchor)}
                onSwitchWorld={handleSwitchWorld}
                reducedMotion={reducedMotion}
              />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PortfolioRouter />
    </BrowserRouter>
  );
}
