import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import BlurText from "../BlurText";
import FadeContent from "../FadeContent";
import ProjectModal from "./ProjectModal";
import { PROJECTS, DOMAINS, assetUrl } from "../../data/projects";
import "./Projects.css";

const TITLE_STEP = {
  animateBy: "words",
  delay: 70,
  stepDuration: 0.4,
  blur: 12,
  distance: 36,
  threshold: 0.2,
};

const EASE = [0.22, 1, 0.36, 1];
const LIST_LIMIT = 6;

const pad = (value) => String(value).padStart(2, "0");
const normalize = (value) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

function filterProjects(query, domain) {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  return PROJECTS.filter((project) => {
    if (domain && project.category !== domain) return false;
    if (tokens.length === 0) return true;
    const haystack = normalize(`${project.name} ${project.shortName} ${project.category} ${project.typeLabel}`);
    return tokens.every((token) => haystack.includes(token));
  });
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="9" r="5.6" />
      <path d="m13.3 13.3 3.7 3.7" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3.5 6 4.5 4.5L12.5 6" />
    </svg>
  );
}

function ChevronIcon({ direction }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={direction === "prev" ? "M9.5 3.5 5 8l4.5 4.5" : "m6.5 3.5 4.5 4.5-4.5 4.5"} />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg className="psw-btn__arrow" viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1.5 6h16M12.8 1.3 17.5 6l-4.7 4.7" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg className="psw-btn__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2.2Z" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg className="psw-btn__ext" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
    </svg>
  );
}

export default function Projects() {
  const reduce = useReducedMotion();
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id);
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [modalId, setModalId] = useState(null);

  const filtered = useMemo(() => filterProjects(query, domain), [query, domain]);
  const selected = PROJECTS.find((project) => project.id === selectedId) ?? PROJECTS[0];
  const visibleItems = expanded ? filtered : filtered.slice(0, LIST_LIMIT);
  const hiddenCount = filtered.length - visibleItems.length;
  const isFiltering = query.trim() !== "" || domain !== "";

  const revealInList = (id) => {
    if (isFiltering) return;
    if (PROJECTS.findIndex((project) => project.id === id) >= LIST_LIMIT) setExpanded(true);
  };

  const selectProject = (id) => {
    setSelectedId(id);
    revealInList(id);
  };

  const applyFilters = (nextQuery, nextDomain) => {
    setQuery(nextQuery);
    setDomain(nextDomain);
    const next = filterProjects(nextQuery, nextDomain);
    let nextSelected = selectedId;
    if (next.length > 0 && !next.some((project) => project.id === selectedId)) {
      nextSelected = next[0].id;
      setSelectedId(nextSelected);
    }
    if (nextQuery.trim() !== "" || nextDomain !== "") {
      if (next.length <= LIST_LIMIT) setExpanded(false);
    } else {
      setExpanded(next.findIndex((project) => project.id === nextSelected) >= LIST_LIMIT);
    }
  };

  const resetFilters = () => applyFilters("", "");

  const stepPreview = (direction) => {
    const pool = filtered.length > 0 ? filtered : PROJECTS;
    const current = pool.findIndex((project) => project.id === selectedId);
    const base = current === -1 ? 0 : current;
    selectProject(pool[(base + direction + pool.length) % pool.length].id);
  };

  const handleListKeys = (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const buttons = Array.from(event.currentTarget.querySelectorAll(".psw-item"));
    const current = buttons.indexOf(document.activeElement);
    if (current === -1) return;
    event.preventDefault();
    const offset = event.key === "ArrowDown" ? 1 : -1;
    buttons[(current + offset + buttons.length) % buttons.length].focus();
  };

  const modalIndex = modalId === null ? -1 : PROJECTS.findIndex((project) => project.id === modalId);

  const navigateModal = (direction) => {
    if (modalIndex === -1) return;
    const next = PROJECTS[(modalIndex + direction + PROJECTS.length) % PROJECTS.length];
    setModalId(next.id);
    setSelectedId(next.id);
    revealInList(next.id);
  };

  return (
    <section id="projets" className="projects">
      <div className="projects-canvas">
        <header className="projects-head">
          <FadeContent className="projects-reveal" blur={4} duration={0.8} threshold={0.2}>
            <p className="projects-eyebrow">
              <span className="projects-eyebrow__dot" aria-hidden="true" />
              Projets
            </p>
          </FadeContent>

          <div className="projects-title" role="heading" aria-level={2}>
            <BlurText className="projects-title__line" text="Des idées aux" {...TITLE_STEP} />
            <BlurText className="projects-title__line projects-title__line--accent" text="réalisations." {...TITLE_STEP} />
          </div>

          <FadeContent className="projects-reveal projects-lead" blur={4} duration={0.9} delay={0.08} threshold={0.2}>
            <p>Une sélection de projets autour de la donnée, de l’analyse et du développement de solutions.</p>
          </FadeContent>

          <FadeContent className="projects-reveal projects-choose" blur={4} duration={0.9} delay={0.14} threshold={0.2}>
            <p>
              <span>Sélectionne un projet pour en voir les détails.</span>
              <ArrowIcon />
            </p>
          </FadeContent>
        </header>

        <div className="projects-switcher">
          <div className="psw-side">
            <div className="psw-controls">
              <label className="psw-search">
                <span className="sr-only">Rechercher un projet</span>
                <SearchIcon />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => applyFilters(event.target.value, domain)}
                  placeholder="Rechercher un projet…"
                  autoComplete="off"
                  spellCheck="false"
                />
              </label>

              <label className="psw-filter">
                <span className="sr-only">Filtrer par domaine</span>
                <span className="psw-select">
                  <select value={domain} onChange={(event) => applyFilters(query, event.target.value)}>
                    <option value="">Tous les domaines</option>
                    {DOMAINS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <span className="psw-select__chevron" aria-hidden="true">
                    <ChevronDownIcon />
                  </span>
                </span>
              </label>
            </div>

            {filtered.length > 0 ? (
              <>
                <ul id="psw-list" className="psw-items" aria-label="Liste des projets" onKeyDown={handleListKeys}>
                  {visibleItems.map((project) => {
                    const active = project.id === selectedId;
                    return (
                      <li key={project.id}>
                        <button
                          type="button"
                          className={`psw-item${active ? " is-active" : ""}`}
                          aria-pressed={active}
                          aria-controls="psw-preview"
                          onClick={() => selectProject(project.id)}
                          style={{
                            "--item-accent": project.theme.accent,
                            "--item-ink": project.theme.ink,
                            "--item-soft": project.theme.soft,
                          }}
                        >
                          <span className="psw-item__num" aria-hidden="true">
                            {project.index}
                          </span>
                          <span className="psw-item__thumb">
                            <img src={assetUrl(project.visual.src)} alt="" width="64" height="48" loading="lazy" decoding="async" />
                          </span>
                          <span className="psw-item__body">
                            <span className="psw-item__name">{project.name}</span>
                            <span className="psw-item__meta">
                              {project.category}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {filtered.length > LIST_LIMIT && (
                  <button
                    type="button"
                    className="psw-toggle"
                    onClick={() => setExpanded((value) => !value)}
                    aria-expanded={expanded}
                    aria-controls="psw-list"
                  >
                    <span>{expanded ? "Voir moins de projets" : `Voir plus de projets (${hiddenCount})`}</span>
                    <span className={expanded ? "psw-toggle__chevron is-open" : "psw-toggle__chevron"} aria-hidden="true">
                      <ChevronDownIcon />
                    </span>
                  </button>
                )}
              </>
            ) : (
              <div className="psw-empty">
                <p>Aucun projet ne correspond à cette recherche.</p>
                <button type="button" className="psw-reset" onClick={resetFilters}>
                  Réinitialiser les filtres
                </button>
              </div>
            )}
          </div>

          <div className="psw-main">
            <article
              id="psw-preview"
              className="psw-preview"
              aria-labelledby="psw-title"
              style={{
                "--pv-accent": selected.theme.accent,
                "--pv-soft": selected.theme.soft,
                "--pv-ink": selected.theme.ink,
              }}
            >
              <p className="sr-only" aria-live="polite">
                Projet {selected.index} sur {pad(PROJECTS.length)} : {selected.name}
              </p>

              <div className="psw-preview__top">
                <span className="psw-badge">
                  <span className="psw-badge__dot" aria-hidden="true" />
                  Projet en vedette
                </span>
                <div className="psw-preview__tools">
                  <span className="psw-preview__count">
                    {selected.index} <span>/ {pad(PROJECTS.length)}</span>
                  </span>
                  <div className="psw-pager" role="group" aria-label="Naviguer entre les projets">
                    <button type="button" className="psw-arrow" onClick={() => stepPreview(-1)} aria-label="Projet précédent">
                      <ChevronIcon direction="prev" />
                    </button>
                    <button type="button" className="psw-arrow" onClick={() => stepPreview(1)} aria-label="Projet suivant">
                      <ChevronIcon direction="next" />
                    </button>
                  </div>
                </div>
              </div>

              <motion.div
                key={selected.id}
                className="psw-preview__body"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0 : 0.32, ease: EASE }}
              >
                <div className="psw-heading">
                  <h3 id="psw-title" className="psw-title">
                    {selected.name}
                  </h3>
                  <p className="psw-meta">
                    <span className="psw-chip">{selected.category}</span>
                  </p>
                </div>

                <p className="psw-desc">{selected.pitch}</p>

                <figure className="psw-visual">
                  <img
                    src={assetUrl(selected.visual.src)}
                    alt={selected.visual.alt}
                    width={selected.visual.width}
                    height={selected.visual.height}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>

                <ul className="psw-stack" aria-label="Stack technique">
                  {selected.stack.map((tool) => (
                    <li key={tool.name}>
                      {tool.logo ? <img src={tool.logo} alt="" width="16" height="16" loading="lazy" aria-hidden="true" /> : null}
                      <span>{tool.name}</span>
                    </li>
                  ))}
                </ul>

                <p className="psw-data">
                  <span className="psw-data__dot" aria-hidden="true" />
                  {selected.dataNote}
                </p>

                <div className="psw-blocks">
                  <div className="psw-block">
                    <h4 className="psw-block__title">Résultat clé</h4>
                    <p>{selected.results[0]}</p>
                  </div>
                </div>

                <div className="psw-actions">
                  <div className="psw-actions__links">
                    <a className="psw-btn psw-btn--primary" href={selected.links.github} target="_blank" rel="noreferrer">
                      <GitHubIcon />
                      <span>Voir sur GitHub</span>
                      <ExternalIcon />
                      <span className="sr-only"> (ouvre dans un nouvel onglet)</span>
                    </a>
                    <button type="button" className="psw-btn psw-btn--ghost" onClick={() => setModalId(selected.id)}>
                      <span>Voir la fiche complète</span>
                      <ArrowIcon />
                    </button>
                    {selected.links.demo && (
                      <a className="psw-btn psw-btn--demo" href={selected.links.demo} target="_blank" rel="noreferrer">
                        <span>Voir la démonstration</span>
                        <ExternalIcon />
                        <span className="sr-only"> (ouvre dans un nouvel onglet)</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </article>
          </div>
        </div>

        <FadeContent className="projects-reveal projects-more" blur={4} duration={0.9} threshold={0.1}>
          <div className="projects-more__head">
            <p className="projects-more__caption">Open Source &amp; Exploration</p>
            <h3 className="projects-more__title">Envie d’explorer tous mes dépôts ?</h3>
            <p className="projects-more__text">
              Découvrez l’ensemble de mes travaux, scripts utilitaires, pipelines et projets collaboratifs directement
              sur mon profil GitHub.
            </p>
            <a className="projects-more__link" href="https://github.com/Sirad12" target="_blank" rel="noreferrer">
              Voir tout mon GitHub (@Sirad12)
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
              </svg>
              <span className="sr-only"> (ouvre dans un nouvel onglet)</span>
            </a>
          </div>
        </FadeContent>
      </div>

      {createPortal(
        <AnimatePresence>
          {modalIndex !== -1 && (
            <ProjectModal
              key="project-modal"
              project={PROJECTS[modalIndex]}
              index={modalIndex}
              total={PROJECTS.length}
              onClose={() => setModalId(null)}
              onNavigate={navigateModal}
            />
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
