import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Download,
  Layers,
  Mail,
  Menu,
  Phone,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { soundManager } from '../../audio/soundManager';
import { useDocumentVisible } from '../../hooks/useDocumentVisible';
import { VirtualCityCanvas } from './VirtualCityCanvas';
import './anime.css';

const NAV_TO_SCROLL = {
  HOME: 0.0,
  ABOUT: 0.16,
  WORKS: 0.56,
  CONTACT: 0.95,
};

export function AnimePortfolio({
  onSwitchToClassical,
  onSwitchWorld,
  reducedMotion,
}) {
  const targetProgressRef = useRef(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeNav, setActiveNav] = useState('HOME');
  const [telemetry, setTelemetry] = useState({ fps: 60, frameMs: 16.6 });
  const [backend, setBackend] = useState('WEBGPU');
  const [menuOpen, setMenuOpen] = useState(false);
  const [standardView, setStandardView] = useState(() => Boolean(reducedMotion));
  const [activeModal, setActiveModal] = useState(null);
  const [hoveringBillboard, setHoveringBillboard] = useState(false);
  const [soundOn, setSoundOn] = useState(() => soundManager.isEnabled());
  const docVisible = useDocumentVisible();

  useEffect(() => {
    return soundManager.subscribe(setSoundOn);
  }, []);

  const handleNav = (nav) => {
    soundManager.playNav();
    setActiveNav(nav);
    targetProgressRef.current = NAV_TO_SCROLL[nav] ?? 0;
    setMenuOpen(false);
  };

  const handleSelectDistrict = useCallback((modalInfo) => {
    soundManager.playClick();
    setActiveModal(modalInfo);
  }, []);

  const handleProgressChange = useCallback((pct) => {
    setScrollPct(pct);
    if (pct < 0.12) setActiveNav('HOME');
    else if (pct < 0.42) setActiveNav('ABOUT');
    else if (pct < 0.85) setActiveNav('WORKS');
    else setActiveNav('CONTACT');
  }, []);

  return (
    <div className={`anime-city-root ${hoveringBillboard ? 'anime-city--pointer' : ''}`}>
      {!standardView && (
        <VirtualCityCanvas
          targetProgressRef={targetProgressRef}
          onProgressChange={handleProgressChange}
          onSelectDistrict={handleSelectDistrict}
          onHoverDistrict={setHoveringBillboard}
          onTelemetry={setTelemetry}
          onBackendReady={setBackend}
          reducedMotion={reducedMotion}
          paused={!docVisible}
        />
      )}

      <div className="anime-vignette" aria-hidden="true" />
      <div className="anime-scanlines" aria-hidden="true" />

      {/* Red progress line */}
      <div
        className="anime-progress-bar"
        style={{ width: `${Math.round(scrollPct * 100)}%` }}
        aria-hidden="true"
      />

      {/* Top-left branding */}
      <div className="anime-hud-brand">
        <div className="anime-hud-brand__title">
          {PORTFOLIO_DATA.owner.displayTitle} <span style={{ fontSize: '0.7rem' }}>©26&apos;</span>
        </div>
        <div className="anime-hud-brand__jp">デジタルマーケティング</div>
        <div className="anime-hud-brand__hint">SCROLL / SWIPE / W / S / SPACE</div>
      </div>

      {/* Top-center Red Pill Nav */}
      <nav className="anime-pill-nav" aria-label="Virtual City HUD Navigation">
        {['HOME', 'ABOUT', 'WORKS', 'CONTACT'].map((nav) => (
          <button
            key={nav}
            type="button"
            onClick={() => handleNav(nav)}
            className={`anime-pill-nav__btn ${
              activeNav === nav ? 'anime-pill-nav__btn--active' : ''
            }`}
          >
            {nav}
          </button>
        ))}
      </nav>

      {/* Top-right Telemetry */}
      <div className="anime-telemetry" aria-hidden="true">
        ENGINE: {backend} | FRAME: {telemetry.frameMs} ms | {telemetry.fps} FPS
      </div>

      {/* Bottom-right Controls */}
      <div className="anime-controls">
        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            onSwitchWorld();
          }}
          className="anime-ctrl-btn"
          aria-label="Switch World"
          title="Switch World"
        >
          <ArrowLeftRight size={14} color="#fb7185" aria-hidden="true" />
          <span>SWITCH WORLD</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            onSwitchToClassical('hero');
          }}
          className="anime-ctrl-btn"
          aria-label="Transform to Classical Mode"
          title="Classical Mode"
        >
          <Sparkles size={14} color="#e2e8f0" aria-hidden="true" />
          <span>CLASSICAL</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            setStandardView((v) => !v);
          }}
          className="anime-ctrl-btn"
          aria-label={standardView ? 'Switch to 3D City View' : 'Switch to Standard Readable View'}
          title={standardView ? '3D View' : 'Standard View'}
        >
          <Layers size={14} color="#2df3ff" aria-hidden="true" />
          <span>{standardView ? '3D VIEW' : 'STANDARD'}</span>
        </button>

        <button
          type="button"
          onClick={() => soundManager.toggle()}
          className="anime-ctrl-icon"
          aria-label={soundOn ? 'Mute sound' : 'Enable sound'}
          aria-pressed={soundOn}
        >
          {soundOn ? <Volume2 size={16} color="#2df3ff" /> : <VolumeX size={16} />}
        </button>

        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            setMenuOpen((o) => !o);
          }}
          className="anime-ctrl-menu"
          aria-label="Toggle system menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {/* System Menu Drawer */}
      {menuOpen && (
        <div className="anime-drawer" role="dialog" aria-label="System Navigation">
          <div className="anime-drawer__kicker">SYSTEM NAVIGATION</div>
          <div className="anime-drawer__nav">
            {['HOME', 'ABOUT', 'WORKS', 'CONTACT'].map((nav) => (
              <button
                key={nav}
                type="button"
                className="anime-drawer__nav-btn"
                onClick={() => handleNav(nav)}
              >
                {nav}
              </button>
            ))}
          </div>
          <div className="anime-drawer__links">
            <a
              href={PORTFOLIO_DATA.resume.fileUrl}
              download={PORTFOLIO_DATA.resume.fileName}
              className="anime-drawer__link"
              style={{ color: '#fda4af' }}
            >
              <Download size={14} /> Download Resume
            </a>
            <a href={PORTFOLIO_DATA.owner.emailHref} className="anime-drawer__link">
              <Mail size={14} /> {PORTFOLIO_DATA.owner.email}
            </a>
            <a href={PORTFOLIO_DATA.owner.phoneHref} className="anime-drawer__link">
              <Phone size={14} /> +91 {PORTFOLIO_DATA.owner.phone}
            </a>
            <a
              href={PORTFOLIO_DATA.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="anime-drawer__link"
              style={{ color: '#94a3b8', marginTop: 4 }}
            >
              Dev: {PORTFOLIO_DATA.developer.shortName} ({PORTFOLIO_DATA.developer.role})
            </a>
          </div>
        </div>
      )}

      {/* Expanded Billboard Dossier Modal */}
      {activeModal && (
        <div
          className="anime-modal-backdrop"
          onClick={() => setActiveModal(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeModal.heading}
        >
          <div
            className="anime-modal"
            style={{ borderColor: activeModal.accent }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="anime-modal__head">
              <div>
                <h2>{activeModal.heading}</h2>
                {activeModal.subtitle && <p className="anime-modal__sub">{activeModal.subtitle}</p>}
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="anime-modal__close"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>

            <ul className="anime-modal__list">
              {activeModal.body.map((line, i) => (
                <li key={i}>
                  <span style={{ color: activeModal.accent }}>▸</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            {activeModal.isContact && (
              <div className="anime-modal__actions">
                <a href={PORTFOLIO_DATA.owner.emailHref} className="anime-modal__cta">
                  <Mail size={14} /> Email Vishal
                </a>
                <a
                  href={PORTFOLIO_DATA.resume.fileUrl}
                  download={PORTFOLIO_DATA.resume.fileName}
                  className="anime-modal__cta"
                  style={{ background: '#0f172a', border: '1px solid #2df3ff' }}
                >
                  <Download size={14} /> Download Resume
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Standard Readable View (Accessible Fallback / Toggle) */}
      {standardView && (
        <main id="main-content" className="anime-standard">
          <div className="anime-standard__inner">
            <header className="anime-standard__hero">
              <h1>{PORTFOLIO_DATA.owner.name}</h1>
              <p style={{ fontFamily: 'var(--font-mono)', color: '#67e8f9', marginTop: 8 }}>
                {PORTFOLIO_DATA.owner.tagline}
              </p>
              <p style={{ color: '#cbd5e1', lineHeight: 1.65, marginTop: 12 }}>
                {PORTFOLIO_DATA.summary.text}
              </p>
            </header>

            <section className="anime-standard__grid">
              {PORTFOLIO_DATA.skills.map((s) => (
                <div key={s.id} className="anime-standard__card">
                  <h3 style={{ color: '#2df3ff' }}>{s.category}</h3>
                  <p>{s.items.join(' • ')}</p>
                </div>
              ))}
            </section>

            <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {PORTFOLIO_DATA.experience.map((ex) => (
                <div key={ex.id} className="anime-standard__card">
                  <h3 style={{ color: '#ffffff', fontSize: '1rem' }}>{ex.role}</h3>
                  <p style={{ fontFamily: 'var(--font-mono)', color: '#67e8f9', fontSize: '0.78rem' }}>
                    {ex.organization} • {ex.period}
                  </p>
                  <ul style={{ marginTop: 10, paddingLeft: 18 }}>
                    {ex.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section className="anime-standard__grid">
              {PORTFOLIO_DATA.projects.map((p) => (
                <div key={p.id} className="anime-standard__card">
                  <h3 style={{ color: '#fb7185' }}>{p.title}</h3>
                  <p>{p.problem}</p>
                  <p style={{ marginTop: 6 }}>{p.contribution}</p>
                </div>
              ))}
            </section>

            <section className="anime-standard__card">
              <h3 style={{ color: '#ffd400' }}>Education &amp; Certifications</h3>
              <ul style={{ paddingLeft: 18, margin: 0 }}>
                {PORTFOLIO_DATA.education.map((e) => (
                  <li key={e.id}>
                    {e.institution} ({e.period}) — {e.degree}
                  </li>
                ))}
                {PORTFOLIO_DATA.certifications.map((c) => (
                  <li key={c.id}>
                    {c.title} ({c.issuer})
                  </li>
                ))}
              </ul>
            </section>

            <section className="anime-standard__card">
              <h3 style={{ color: '#2df3ff' }}>Contact &amp; Resume</h3>
              <p>
                Email:{' '}
                <a href={PORTFOLIO_DATA.owner.emailHref} style={{ color: '#67e8f9' }}>
                  {PORTFOLIO_DATA.owner.email}
                </a>{' '}
                | Phone:{' '}
                <a href={PORTFOLIO_DATA.owner.phoneHref} style={{ color: '#67e8f9' }}>
                  +91 {PORTFOLIO_DATA.owner.phone}
                </a>
              </p>
              <p style={{ marginTop: 10, fontSize: '0.8rem', color: '#94a3b8' }}>
                Developed by{' '}
                <a
                  href={PORTFOLIO_DATA.developer.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#f8fafc', textDecoration: 'underline' }}
                >
                  {PORTFOLIO_DATA.developer.name}
                </a>
              </p>
            </section>
          </div>
        </main>
      )}
    </div>
  );
}

export default AnimePortfolio;
