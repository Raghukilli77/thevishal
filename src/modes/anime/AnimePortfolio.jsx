import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Download,
  Mail,
  Menu,
  Phone,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA, SECTION_IDS, SECTION_LABELS } from '../../data/portfolio';
import { SoundToggle } from '../../components/shared/SoundToggle';
import { SwitchWorldButton } from '../../components/shared/SwitchWorldButton';
import { useDocumentVisible } from '../../hooks/useDocumentVisible';
import { soundManager } from '../../audio/soundManager';
import { VirtualCityBackdrop } from './VirtualCityBackdrop';
import './anime.css';

const PILL_NAV_IDS = ['hero', 'projects', 'about', 'contact'];

function MiniMascotSvg() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="anime-mini-mascot"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="17" fill="#18050d" stroke="#ff2a5f" strokeWidth="2" />
      <path d="M11 17L17 20L11 23Z" fill="#ff2a5f" />
      <path d="M29 17L23 20L29 23Z" fill="#ff2a5f" />
      <rect x="14" y="27" width="12" height="3" rx="1.5" fill="#ff2a5f" />
    </svg>
  );
}

export function AnimePortfolio({
  activeSection,
  scrollToSection,
  onSwitchToClassical,
  onSwitchWorld,
  reducedMotion,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 767 : false
  );
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [reticlePos, setReticlePos] = useState({ x: -100, y: -100, visible: false });
  const [scrollDepth, setScrollDepth] = useState(0);
  const docVisible = useDocumentVisible();

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 767);
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollDepth(window.scrollY / max);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (isMobile || reducedMotion) return;
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    setPointer({ x: nx, y: ny });
    setReticlePos({ x: e.clientX, y: e.clientY, visible: true });
  };

  const handleNavClick = (id) => {
    soundManager.playNav();
    setMobileMenuOpen(false);
    scrollToSection(id);
  };

  const cardReveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <div
      className="anime-root"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setReticlePos((p) => ({ ...p, visible: false }))}
    >
      {/* Desktop Reticle Cursor */}
      {!isMobile && !reducedMotion && reticlePos.visible && (
        <div
          className="anime-reticle"
          style={{ transform: `translate3d(${reticlePos.x}px, ${reticlePos.y}px, 0)` }}
          aria-hidden="true"
        />
      )}

      {/* 3D Virtual City HUD Wall */}
      <VirtualCityBackdrop
        pointer={pointer}
        scrollDepth={scrollDepth}
        dimmed={activeSection !== 'hero'}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        paused={!docVisible}
      />

      {/* Top Pill Nav */}
      <header className="anime-nav">
        <div className="anime-nav__inner">
          <a
            href="#hero"
            className="anime-brand"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
          >
            {PORTFOLIO_DATA.owner.displayTitle}
          </a>

          <nav className="anime-pill-nav" aria-label="Anime HUD navigation">
            {PILL_NAV_IDS.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => handleNavClick(id)}
                className={`anime-pill-nav__btn ${
                  activeSection === id ? 'anime-pill-nav__btn--active' : ''
                }`}
              >
                {SECTION_LABELS.anime[id]}
              </button>
            ))}
          </nav>

          <div className="anime-nav__actions">
            <SoundToggle variant="anime" />
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                onSwitchToClassical(activeSection);
              }}
              className="switch-world-btn switch-world-btn--anime"
              aria-label="Power down to Classical Mode"
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>Classical</span>
            </button>
            <SwitchWorldButton onClick={onSwitchWorld} variant="anime" />
            <button
              type="button"
              className="anime-mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open full-screen HUD menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen HUD Menu */}
      {mobileMenuOpen && (
        <div className="anime-mobile-hud" role="dialog" aria-label="Virtual City Navigation">
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="anime-brand">SYSTEM MENU // VISHAL</span>
              <button
                type="button"
                className="anime-mobile-menu-btn"
                style={{ display: 'inline-flex' }}
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close HUD menu"
              >
                <X size={20} />
              </button>
            </div>
            <nav className="anime-mobile-hud__list">
              {SECTION_IDS.map((id, index) => (
                <button
                  key={id}
                  type="button"
                  className="anime-mobile-hud__item"
                  onClick={() => handleNavClick(id)}
                >
                  0{index + 1} // {SECTION_LABELS.anime[id]}
                </button>
              ))}
            </nav>
          </div>
          <p className="anime-muted">VIRTUAL CITY // 接続中</p>
        </div>
      )}

      <main id="main-content" className="anime-main">
        {/* 1. Hero: Central Billboard */}
        <section id="hero" className="anime-hero">
          <div className="anime-avatar-strip" aria-hidden="true">
            <img src="/anime/vishal-avatar.jpg" alt="" className="anime-avatar-tile" />
            <img src="/anime/companion-avatar.jpg" alt="" className="anime-avatar-tile" />
            <img src="/anime/red-mascot.jpg" alt="" className="anime-avatar-tile" />
          </div>

          <div className="anime-billboard-wrap">
            <div className="anime-portrait-frame">
              <img
                src="/anime/vishal-avatar.jpg"
                alt="Original cyberpunk anime portrait representing Vishal Bondu"
              />
              <div className="anime-portrait-tag">UNIT: VISHAL // 01</div>
            </div>

            <motion.div
              className="anime-billboard"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="anime-billboard__kicker">SYSTEM ONLINE // オンライン</p>
              <h1 className="anime-billboard__title">{PORTFOLIO_DATA.owner.displayTitle}</h1>
              <p className="anime-billboard__role">
                {PORTFOLIO_DATA.owner.name} — {PORTFOLIO_DATA.owner.tagline}
              </p>
              <div className="anime-billboard__actions">
                <button
                  type="button"
                  className="anime-btn-primary"
                  onClick={() => handleNavClick('projects')}
                >
                  <Terminal size={15} aria-hidden="true" />
                  <span>EXPLORE MISSIONS</span>
                </button>
                <a
                  href={PORTFOLIO_DATA.resume.fileUrl}
                  download={PORTFOLIO_DATA.resume.fileName}
                  className="anime-btn-secondary"
                  onClick={() => soundManager.playClick()}
                >
                  <Download size={15} aria-hidden="true" />
                  <span>DOWNLOAD DOSSIER</span>
                </a>
              </div>
            </motion.div>

            <div className="anime-portrait-frame">
              <img
                src="/anime/companion-avatar.jpg"
                alt="Original cyberpunk anime operator companion avatar"
              />
              <div className="anime-portrait-tag">OP-LINK // 接続中</div>
            </div>
          </div>

          <div className="anime-mascot-dock" aria-hidden="true">
            <MiniMascotSvg />
            <MiniMascotSvg />
            <img
              src="/anime/red-mascot.jpg"
              alt=""
              className="anime-mascot-main"
            />
            <MiniMascotSvg />
            <MiniMascotSvg />
          </div>
        </section>

        {/* 2. About = Character Profile */}
        <motion.section id="about" className="anime-section" {...cardReveal}>
          <div className="anime-hud-panel">
            <div className="anime-hud-header">
              <div>
                <p className="anime-section-code">01 // CHARACTER PROFILE // ユーザー</p>
                <h2 className="anime-h2">{PORTFOLIO_DATA.summary.headline}</h2>
              </div>
              <div className="vc-hazard" aria-hidden="true" />
            </div>
            <p className="anime-body">{PORTFOLIO_DATA.summary.text}</p>
            <div className="anime-grid-2" style={{ marginTop: 22 }}>
              <div className="anime-subcard">
                <h3>Core Competencies</h3>
                <div className="anime-chips">
                  {PORTFOLIO_DATA.competencies.map((c) => (
                    <span key={c} className="anime-chip">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div className="anime-subcard">
                <h3>Languages</h3>
                <div className="anime-chips">
                  {PORTFOLIO_DATA.languages.map((l) => (
                    <span key={l.name} className="anime-chip">
                      {l.name} · {l.level}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* 3. Education = Training Log */}
        <motion.section id="education" className="anime-section" {...cardReveal}>
          <div className="anime-hud-panel">
            <div className="anime-hud-header">
              <div>
                <p className="anime-section-code">02 // TRAINING LOG // 履歴</p>
                <h2 className="anime-h2">Academic Origin Timeline</h2>
              </div>
            </div>
            <div className="anime-grid-2">
              {PORTFOLIO_DATA.education.map((edu) => (
                <article key={edu.id} className="anime-subcard">
                  <p className="anime-section-code">{edu.period}</p>
                  <h3>{edu.institution}</h3>
                  <p className="anime-body" style={{ fontWeight: 600, marginBottom: 6 }}>
                    {edu.degree}
                  </p>
                  <p className="anime-muted">{edu.notes}</p>
                </article>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 4. Skills = Ability Matrix */}
        <motion.section id="skills" className="anime-section" {...cardReveal}>
          <div className="anime-hud-panel">
            <div className="anime-hud-header">
              <div>
                <p className="anime-section-code">03 // ABILITY MATRIX // スキル</p>
                <h2 className="anime-h2">Equipped Marketing Capabilities</h2>
              </div>
            </div>
            <div className="anime-grid-2">
              {PORTFOLIO_DATA.skills.map((group) => (
                <article key={group.id} className="anime-subcard">
                  <p className="anime-section-code">{group.code}</p>
                  <h3>{group.category}</h3>
                  <div className="anime-chips">
                    {group.items.map((item) => (
                      <span key={item} className="anime-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 5. Projects = Missions */}
        <motion.section id="projects" className="anime-section" {...cardReveal}>
          <div className="anime-hud-panel">
            <div className="anime-hud-header">
              <div>
                <p className="anime-section-code">04 // MISSIONS // ミッション</p>
                <h2 className="anime-h2">Case Studies &amp; Field Briefs</h2>
              </div>
              <div className="vc-hazard" aria-hidden="true" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {PORTFOLIO_DATA.projects.map((project) => (
                <article
                  key={project.id}
                  className={`anime-mission-card ${
                    project.isPlaceholder ? 'anime-mission-card--placeholder' : ''
                  }`}
                >
                  <p className="anime-section-code">{project.code}</p>
                  <h3 style={{ fontFamily: 'var(--font-anime-display)', margin: '0 0 6px' }}>
                    {project.title}
                  </h3>
                  <p className="anime-muted">{project.subtitle}</p>

                  <div className="anime-chips">
                    {project.tools.map((t) => (
                      <span key={t} className="anime-chip">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="anime-grid-2" style={{ marginTop: 14 }}>
                    <div className="anime-mission-block">
                      <h4>Problem</h4>
                      <p className="anime-muted">{project.problem}</p>
                    </div>
                    <div className="anime-mission-block">
                      <h4>Approach</h4>
                      <p className="anime-muted">{project.approach}</p>
                    </div>
                    <div className="anime-mission-block">
                      <h4>Contribution</h4>
                      <p className="anime-muted">{project.contribution}</p>
                    </div>
                    <div className="anime-mission-block">
                      <h4>Debrief / Learning</h4>
                      <p className="anime-muted">{project.learning}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 6. Experience = Field Operations */}
        <motion.section id="experience" className="anime-section" {...cardReveal}>
          <div className="anime-hud-panel">
            <div className="anime-hud-header">
              <div>
                <p className="anime-section-code">05 // FIELD OPERATIONS // 実務経験</p>
                <h2 className="anime-h2">Operational Log</h2>
              </div>
            </div>
            <div className="anime-grid-2">
              {PORTFOLIO_DATA.experience.map((exp) => (
                <article key={exp.id} className="anime-subcard">
                  <p className="anime-section-code">{exp.period}</p>
                  <h3>{exp.role}</h3>
                  <p className="anime-muted" style={{ marginBottom: 12 }}>
                    {exp.organization}
                  </p>
                  <ul style={{ margin: 0, paddingLeft: 18, color: '#cbd5e1', lineHeight: 1.6 }}>
                    {exp.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 7. Certifications = Unlocked Badges */}
        <motion.section id="certifications" className="anime-section" {...cardReveal}>
          <div className="anime-hud-panel">
            <div className="anime-hud-header">
              <div>
                <p className="anime-section-code">06 // UNLOCKED BADGES // 認定</p>
                <h2 className="anime-h2">Verified Credentials &amp; Service</h2>
              </div>
            </div>
            <div className="anime-grid-2">
              {PORTFOLIO_DATA.certifications.map((cert) => (
                <article key={cert.id} className="anime-subcard">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#00f0ff', marginBottom: 6 }}>
                    <Award size={16} aria-hidden="true" />
                    <span className="anime-section-code" style={{ margin: 0 }}>
                      {cert.category} · {cert.issuer}
                    </span>
                  </div>
                  <h3>{cert.title}</h3>
                  {cert.detail && <p className="anime-muted">{cert.detail}</p>}
                </article>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 8. Resume = Download Dossier */}
        <motion.section id="resume" className="anime-section" {...cardReveal}>
          <div className="anime-hud-panel" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
            <div>
              <p className="anime-section-code">07 // DOSSIER FILE // 履歴書</p>
              <h2 className="anime-h2">Download Personnel Dossier</h2>
              <p className="anime-muted" style={{ marginTop: 8, maxWidth: '54ch' }}>
                {PORTFOLIO_DATA.resume.note}
              </p>
            </div>
            <a
              href={PORTFOLIO_DATA.resume.fileUrl}
              download={PORTFOLIO_DATA.resume.fileName}
              className="anime-btn-primary"
              onClick={() => soundManager.playClick()}
            >
              <Download size={16} aria-hidden="true" />
              <span>DOWNLOAD DOSSIER (PDF)</span>
            </a>
          </div>
        </motion.section>

        {/* 9. Contact = Open Comms Channel */}
        <motion.section id="contact" className="anime-section" {...cardReveal}>
          <div className="anime-hud-panel">
            <div className="anime-hud-header">
              <div>
                <p className="anime-section-code">08 // OPEN COMMS CHANNEL // 連絡先</p>
                <h2 className="anime-h2">Direct Transmission</h2>
              </div>
            </div>
            <div className="anime-grid-2">
              <a
                href={PORTFOLIO_DATA.owner.emailHref}
                className="anime-subcard"
                style={{ textDecoration: 'none' }}
                onClick={() => soundManager.playClick()}
              >
                <Mail size={20} color="#00f0ff" aria-hidden="true" />
                <p className="anime-section-code" style={{ marginTop: 10 }}>
                  EMAIL FREQUENCY
                </p>
                <h3 style={{ wordBreak: 'break-word', fontSize: 'clamp(0.9rem, 3.5vw, 1.05rem)' }}>
                  {PORTFOLIO_DATA.owner.email}
                </h3>
              </a>

              <a
                href={PORTFOLIO_DATA.owner.phoneHref}
                className="anime-subcard"
                style={{ textDecoration: 'none' }}
                onClick={() => soundManager.playClick()}
              >
                <Phone size={20} color="#ff2a5f" aria-hidden="true" />
                <p className="anime-section-code" style={{ marginTop: 10 }}>
                  VOICE LINE
                </p>
                <h3>{PORTFOLIO_DATA.owner.phone}</h3>
              </a>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="anime-footer">
        <span>VIRTUAL CITY // {PORTFOLIO_DATA.owner.name}</span>
        <span>{PORTFOLIO_DATA.owner.portfolioPlaceholderNote}</span>
      </footer>
    </div>
  );
}

export default AnimePortfolio;
