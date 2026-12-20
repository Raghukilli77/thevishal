import { useCallback, useEffect, useState } from 'react';
import { SECTION_IDS } from '../data/portfolio';

/**
 * Tracks the currently visible section ID (mapped 1:1 across Classical and Anime modes)
 * and provides smooth scrolling (honouring prefers-reduced-motion).
 */
export function useScrollAnchor(reducedMotion = false) {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback(
    (id) => {
      const target = document.getElementById(id);
      if (!target) return;
      setActiveSection(id);
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    [reducedMotion]
  );

  return { activeSection, setActiveSection, scrollToSection };
}
