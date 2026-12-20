import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  Mail,
  Menu,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA, SECTION_IDS, SECTION_LABELS } from '../../data/portfolio';
import { SoundToggle } from '../../components/shared/SoundToggle';
import { SwitchWorldButton } from '../../components/shared/SwitchWorldButton';
import { soundManager } from '../../audio/soundManager';
import './classical.css';

const NAV_SECTIONS = ['about', 'education', 'skills', 'projects', 'experience', 'contact'];

export function ClassicalPortfolio({
  activeSection,
  scrollToSection,
  onSwitchToAnime,
  onSwitchWorld,
  reducedMotion,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const fadeUp = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      };

  const handleNavClick = (id) => {
    soundManager.playNav();
    setMobileMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <div className="classical-root">
      <header className="classical-nav">
        <div className="classical-nav__inner">
          <a
            href="#hero"
            className="classical-brand"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
          >
            {PORTFOLIO_DATA.owner.name}
          </a>

          <nav className="classical-nav__links" aria-label="Classical portfolio sections">
            {NAV_SECTIONS.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => handleNavClick(id)}
                className={`classical-nav__link ${
                  activeSection === id ? 'classical-nav__link--active' : ''
                }`}
              >
                {SECTION_LABELS.classical[id]}
              </button>
            ))}
          </nav>

          <div className="classical-nav__actions">
            <SoundToggle variant="classical" />
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                onSwitchToAnime(activeSection);
              }}
              className="switch-world-btn switch-world-btn--classical"
              aria-label="Transform into Anime Mode"
              title="Enter Anime Mode"
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>Anime Mode</span>
            </button>
            <SwitchWorldButton onClick={onSwitchWorld} variant="classical" />
            <button
              type="button"
              className="classical-mobile-toggle"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="classical-mobile-drawer" aria-label="Mobile navigation">
            {SECTION_IDS.map((id) => (
              <button
                key={id}
                type="button"
                className="classical-mobile-drawer__link"
                onClick={() => handleNavClick(id)}
              >
                {SECTION_LABELS.classical[id]}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main id="main-content" className="classical-main">
        {/* 1. Hero */}
        <section id="hero" className="classical-hero">
          <span className="classical-hero__eyebrow">
            {PORTFOLIO_DATA.owner.roleShort}
          </span>
          <h1 className="classical-hero__title">
            {PORTFOLIO_DATA.owner.name}
          </h1>
          <p className="classical-hero__tagline">
            {PORTFOLIO_DATA.owner.tagline}
          </p>
          <div className="classical-hero__actions">
            <button
              type="button"
              className="classical-pill-btn classical-pill-btn--primary"
              onClick={() => handleNavClick('projects')}
            >
              <span>View Projects</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </button>
            <a
              href={PORTFOLIO_DATA.resume.fileUrl}
              download={PORTFOLIO_DATA.resume.fileName}
              className="classical-pill-btn classical-pill-btn--secondary"
              onClick={() => soundManager.playClick()}
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </section>

        {/* 2. About Me */}
        <motion.section id="about" className="classical-section" {...fadeUp}>
          <p className="classical-kicker">01 / About Me</p>
          <h2 className="classical-h2">{PORTFOLIO_DATA.summary.headline}</h2>
          <div className="classical-about-grid">
            <div>
              <p className="classical-lead">{PORTFOLIO_DATA.summary.text}</p>
              <div className="classical-chip-list">
                {PORTFOLIO_DATA.summary.interests.map((interest) => (
                  <span key={interest} className="classical-chip">
                    Focus: {interest}
                  </span>
                ))}
              </div>
            </div>

            <aside className="classical-meta-card">
              <div>
                <h3>Core Competencies</h3>
                <div className="classical-chip-list">
                  {PORTFOLIO_DATA.competencies.map((item) => (
                    <span key={item} className="classical-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3>Languages</h3>
                <div className="classical-chip-list">
                  {PORTFOLIO_DATA.languages.map((lang) => (
                    <span key={lang.name} className="classical-chip">
                      {lang.name} ({lang.level})
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </motion.section>

        {/* 3. Education */}
        <motion.section id="education" className="classical-section" {...fadeUp}>
          <p className="classical-kicker">02 / Education</p>
          <h2 className="classical-h2">Academic Foundation</h2>
          <div className="classical-timeline">
            {PORTFOLIO_DATA.education.map((edu) => (
              <article key={edu.id} className="classical-timeline-item">
                <div className="classical-timeline-period">{edu.period}</div>
                <div>
                  <h3>{edu.institution}</h3>
                  <p className="classical-timeline-degree">{edu.degree}</p>
                  <p className="classical-muted">{edu.notes}</p>
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        {/* 4. Skills */}
        <motion.section id="skills" className="classical-section" {...fadeUp}>
          <p className="classical-kicker">03 / Skills</p>
          <h2 className="classical-h2">Marketing &amp; Strategy Capabilities</h2>
          <div className="classical-skills-grid">
            {PORTFOLIO_DATA.skills.map((group) => (
              <article key={group.id} className="classical-skill-card">
                <h3>{group.category}</h3>
                <div className="classical-chip-list">
                  {group.items.map((skill) => (
                    <span key={skill} className="classical-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        {/* 5. Projects / Case Studies */}
        <motion.section id="projects" className="classical-section" {...fadeUp}>
          <p className="classical-kicker">04 / Projects &amp; Case Studies</p>
          <h2 className="classical-h2">Applied Marketing Work</h2>
          <div className="classical-projects-list">
            {PORTFOLIO_DATA.projects.map((project) => (
              <article
                key={project.id}
                className={`classical-project-card ${
                  project.isPlaceholder ? 'classical-project-card--placeholder' : ''
                }`}
              >
                <div className="classical-project-header">
                  <div>
                    <h3>{project.title}</h3>
                    <p className="classical-muted">{project.subtitle}</p>
                  </div>
                  <div className="classical-chip-list">
                    {project.tools.map((tool) => (
                      <span key={tool} className="classical-chip">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="classical-project-grid">
                  <div className="classical-project-block">
                    <h4>Problem</h4>
                    <p className="classical-muted">{project.problem}</p>
                  </div>
                  <div className="classical-project-block">
                    <h4>Approach</h4>
                    <p className="classical-muted">{project.approach}</p>
                  </div>
                  <div className="classical-project-block">
                    <h4>Contribution</h4>
                    <p className="classical-muted">{project.contribution}</p>
                  </div>
                  <div className="classical-project-block">
                    <h4>What Was Learned</h4>
                    <p className="classical-muted">{project.learning}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        {/* 6. Internship / Experience */}
        <motion.section id="experience" className="classical-section" {...fadeUp}>
          <p className="classical-kicker">05 / Experience</p>
          <h2 className="classical-h2">Internship &amp; Practical Business Experience</h2>
          <div className="classical-exp-list">
            {PORTFOLIO_DATA.experience.map((exp) => (
              <article key={exp.id} className="classical-exp-card">
                <div className="classical-exp-top">
                  <div>
                    <h3>{exp.role}</h3>
                    <p className="classical-muted">{exp.organization}</p>
                  </div>
                  <span className="classical-chip">{exp.period}</span>
                </div>
                <ul className="classical-bullets">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </motion.section>

        {/* 7. Achievements & Certifications */}
        <motion.section id="certifications" className="classical-section" {...fadeUp}>
          <p className="classical-kicker">06 / Certifications &amp; Activities</p>
          <h2 className="classical-h2">Credentials &amp; Community Service</h2>
          <div className="classical-cert-grid">
            {PORTFOLIO_DATA.certifications.map((cert) => (
              <article key={cert.id} className="classical-cert-card">
                <span className="classical-kicker" style={{ marginBottom: 4 }}>
                  {cert.category} · {cert.issuer}
                </span>
                <h3>{cert.title}</h3>
                {cert.detail && <p className="classical-muted">{cert.detail}</p>}
              </article>
            ))}
          </div>
        </motion.section>

        {/* 8. Resume Download */}
        <motion.section id="resume" className="classical-section" {...fadeUp}>
          <div className="classical-resume-banner">
            <div>
              <h2>Download Complete Resume</h2>
              <p>{PORTFOLIO_DATA.resume.note}</p>
            </div>
            <a
              href={PORTFOLIO_DATA.resume.fileUrl}
              download={PORTFOLIO_DATA.resume.fileName}
              className="classical-resume-btn"
              onClick={() => soundManager.playClick()}
            >
              <Download size={18} aria-hidden="true" />
              <span>Vishal_Bondu_Resume.pdf</span>
            </a>
          </div>
        </motion.section>

        {/* 9. Contact */}
        <motion.section id="contact" className="classical-section" {...fadeUp}>
          <p className="classical-kicker">07 / Contact</p>
          <h2 className="classical-h2">Start a Conversation</h2>
          <div className="classical-contact-grid">
            <a
              href={PORTFOLIO_DATA.owner.emailHref}
              className="classical-contact-card"
              onClick={() => soundManager.playClick()}
            >
              <Mail size={20} aria-hidden="true" />
              <span className="classical-kicker" style={{ margin: 0 }}>
                Email
              </span>
              <span className="classical-contact-value">{PORTFOLIO_DATA.owner.email}</span>
            </a>

            <a
              href={PORTFOLIO_DATA.owner.phoneHref}
              className="classical-contact-card"
              onClick={() => soundManager.playClick()}
            >
              <Phone size={20} aria-hidden="true" />
              <span className="classical-kicker" style={{ margin: 0 }}>
                Phone
              </span>
              <span className="classical-contact-value">{PORTFOLIO_DATA.owner.phone}</span>
            </a>
          </div>
        </motion.section>
      </main>

      <footer className="classical-footer">
        <span>© {new Date().getFullYear()} {PORTFOLIO_DATA.owner.name}</span>
        <span>
          Developed by{' '}
          <a
            href={PORTFOLIO_DATA.developer.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3 }}
          >
            {PORTFOLIO_DATA.developer.name}
          </a>
        </span>
      </footer>
    </div>
  );
}

export default ClassicalPortfolio;
