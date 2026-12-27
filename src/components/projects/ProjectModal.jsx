import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { PROJECTS, assetUrl } from "../../data/projects";
import "./ProjectModal.css";

const EASE = [0.22, 1, 0.36, 1];
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const pad = (value) => String(value).padStart(2, "0");

function GitHubIcon() {
  return (
    <svg className="pm-btn__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2.2Z" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg className="pm-btn__ext" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
    </svg>
  );
}

function SectionHead({ letter, id, children }) {
  return (
    <div className="pm-section__head">
      <span className="pm-letter" aria-hidden="true">
        {letter}
      </span>
      <h3 id={id} className="pm-section__title">
        {children}
      </h3>
    </div>
  );
}

export default function ProjectModal({ project, index, total, onClose, onNavigate }) {
  const reduce = useReducedMotion();
  const overlayRef = useRef(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const onNavigateRef = useRef(onNavigate);
  onCloseRef.current = onClose;
  onNavigateRef.current = onNavigate;

  const firstProject = useRef(true);
  const { theme, links, visual } = project;
  const previous = PROJECTS[(index - 1 + total) % total];
  const next = PROJECTS[(index + 1) % total];
  const wide = visual.width / visual.height > 1.8;

  useEffect(() => {
    triggerRef.current = document.activeElement;
    const html = document.documentElement;
    const scrollY = window.scrollY;
    const previousOverflow = html.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollbar = window.innerWidth - html.clientWidth;

    html.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    const frame = window.requestAnimationFrame(() => dialogRef.current?.focus({ preventScroll: true }));

    const keepFocus = (event) => {
      const dialog = dialogRef.current;
      if (dialog && event.target instanceof Node && !dialog.contains(event.target)) {
        dialog.focus({ preventScroll: true });
      }
    };
    document.addEventListener("focusin", keepFocus);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("focusin", keepFocus);
      html.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      window.scrollTo({ top: scrollY, left: 0, behavior: "instant" });
      const trigger = triggerRef.current;
      const target = trigger && document.contains(trigger) ? trigger : document.querySelector(".psw-item.is-active");
      if (target && typeof target.focus === "function") {
        target.focus({ preventScroll: true });
      }
    };
  }, []);

  useEffect(() => {
    if (firstProject.current) {
      firstProject.current = false;
      return;
    }
    overlayRef.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const handleBackdrop = (event) => {
    if (event.target === overlayRef.current) onClose();
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key === "Tab") {
      const dialog = dialogRef.current;
      if (!dialog) return;
      const nodes = Array.from(dialog.querySelectorAll(FOCUSABLE)).filter((el) => el.getClientRects().length > 0);
      if (nodes.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const current = document.activeElement;
      if (event.shiftKey) {
        if (current === first || !dialog.contains(current)) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last || !dialog.contains(current)) {
        event.preventDefault();
        first.focus();
      }
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      onNavigate(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      onNavigate(1);
    }
  };

  return (
    <motion.div
      ref={overlayRef}
      className="pm-overlay"
      onPointerDown={handleBackdrop}
      onKeyDown={handleKeyDown}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.3, ease: "easeOut" }}
    >
      <motion.div
        ref={dialogRef}
        className="pm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pm-title"
        aria-describedby="pm-desc"
        tabIndex={-1}
        style={{
          "--pm-accent": theme.accent,
          "--pm-soft": theme.soft,
          "--pm-accent-ink": theme.ink,
          "--pm-header-bg": theme.headerBg,
        }}
        initial={reduce ? false : { opacity: 0, y: 36, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 22, scale: 0.98 }}
        transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
      >
        <div className="pm-topbar">
          <p className="pm-topbar__count">
            Projet <strong>{project.index}</strong> <span>/ {pad(total)}</span>
          </p>
          <button type="button" className="pm-close" onClick={onClose} aria-label="Fermer la fiche projet">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
              <path d="m3.2 3.2 9.6 9.6M12.8 3.2l-9.6 9.6" />
            </svg>
          </button>
        </div>
        <p className="pm-sr" aria-live="polite">
          Projet {index + 1} sur {total} : {project.name}
        </p>

        <motion.div
          key={project.id}
          className="pm-content"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.35, ease: EASE, delay: reduce ? 0 : 0.04 }}
        >
          <header className={wide ? "pm-hero pm-hero--wide" : "pm-hero"}>
            <div className="pm-hero__text">
              <p className="pm-eyebrow">
                <span className="pm-letter" aria-hidden="true">
                  A
                </span>
                <span className="pm-hero__cat">{project.category}</span>
              </p>
              <h2 id="pm-title" className="pm-title">
                {project.name}
              </h2>
              <p id="pm-desc" className="pm-desc">
                {project.description}
              </p>
            </div>
            <figure className="pm-hero__visual">
              <img src={assetUrl(visual.src)} alt={visual.alt} width={visual.width} height={visual.height} />
            </figure>
          </header>

          <div className="pm-body">
            <section className="pm-section" aria-labelledby="pm-h-objective">
              <SectionHead letter="B" id="pm-h-objective">
                Objectif
              </SectionHead>
              <p className="pm-objective">{project.objective}</p>
            </section>

            <section className="pm-section" aria-labelledby="pm-h-realization">
              <SectionHead letter="C" id="pm-h-realization">
                Réalisation
              </SectionHead>
              <ol className="pm-steps">
                {project.realization.map((item, i) => (
                  <li key={item} className="pm-step">
                    <span className="pm-step__num" aria-hidden="true">
                      {pad(i + 1)}
                    </span>
                    <div className="pm-step__body">
                      <p>{item}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="pm-section" aria-labelledby="pm-h-results">
              <SectionHead letter="D" id="pm-h-results">
                Résultats
              </SectionHead>
              <div className="pm-results">
                <div className="pm-results__col pm-results__col--facts">
                  <h4 className="pm-results__title">Résultats clés</h4>
                  <ul>
                    {project.results.map((fact) => (
                      <li key={fact}>{fact}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section className="pm-section" aria-labelledby="pm-h-stack">
              <SectionHead letter="E" id="pm-h-stack">
                Stack technique
              </SectionHead>
              <ul className="pm-stack">
                {project.stack.map((tool) => (
                  <li key={tool.name}>
                    {tool.logo ? (
                      <img className="pm-stack__logo" src={tool.logo} alt="" width="18" height="18" aria-hidden="true" />
                    ) : (
                      <span className="pm-stack__dot" aria-hidden="true" />
                    )}
                    <span>{tool.name}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="pm-section" aria-labelledby="pm-h-links">
              <SectionHead letter="F" id="pm-h-links">
                Liens et démonstration
              </SectionHead>
              <div className="pm-links">
                {links.github && (
                  <a className="pm-btn pm-btn--github" href={links.github} target="_blank" rel="noreferrer">
                    <GitHubIcon />
                    <span>Voir le projet sur GitHub</span>
                    <ExternalIcon />
                    <span className="pm-sr"> (ouvre dans un nouvel onglet)</span>
                  </a>
                )}
                {links.demo && (
                  <a className="pm-btn pm-btn--demo" href={links.demo} target="_blank" rel="noreferrer">
                    <span>Voir la démonstration</span>
                    <ExternalIcon />
                    <span className="pm-sr"> (ouvre dans un nouvel onglet)</span>
                  </a>
                )}
                {links.note && (
                  <p className="pm-note">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 11v5.2" />
                      <path d="M12 7.6v.2" />
                    </svg>
                    <span>{links.note}</span>
                  </p>
                )}
              </div>
              {project.figures.length > 0 && (
                <div className="pm-gallery">
                  <p className="pm-subhead">Captures &amp; figures</p>
                  <div className="pm-figures">
                    {project.figures.map((figure) => (
                      <figure key={figure.src} className="pm-figure">
                        <img src={assetUrl(figure.src)} alt={figure.alt} width={figure.width} height={figure.height} loading="lazy" />
                        <figcaption>{figure.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </div>
        </motion.div>

        <nav className="pm-pager" aria-label="Navigation entre les projets">
          <button type="button" className="pm-pager__btn pm-pager__btn--prev" onClick={() => onNavigate(-1)}>
            <span className="pm-pager__arrow" aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9.5 3.5 5 8l4.5 4.5" />
              </svg>
            </span>
            <span className="pm-pager__text">
              <span className="pm-pager__dir">Projet précédent</span>
              <span className="pm-pager__name">{previous.shortName}</span>
            </span>
          </button>
          <button type="button" className="pm-pager__btn pm-pager__btn--next" onClick={() => onNavigate(1)}>
            <span className="pm-pager__text">
              <span className="pm-pager__dir">Projet suivant</span>
              <span className="pm-pager__name">{next.shortName}</span>
            </span>
            <span className="pm-pager__arrow" aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6.5 3.5 4.5 4.5-4.5 4.5" />
              </svg>
            </span>
          </button>
        </nav>
      </motion.div>
    </motion.div>
  );
}
