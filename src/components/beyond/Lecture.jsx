import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const PAGES = [
  {
    text: "Chaque livre est une porte que l’on pousse sans savoir où elle mène.",
    source: "Carnet de lecture",
  },
  {
    text: "J’ai toujours imaginé que le Paradis serait une sorte de bibliothèque.",
    source: "Jorge Luis Borges",
  },
  {
    text: "Un chapitre le soir, et le lendemain le monde a légèrement changé.",
    source: "Carnet de lecture",
  },
  {
    text: "Lire, c’est prêter sa voix à quelqu’un d’autre le temps de quelques pages.",
    source: "Carnet de lecture",
  },
];

const pad = (value) => String(value).padStart(2, "0");

export default function Lecture() {
  const [page, setPage] = useState(0);
  const current = PAGES[page];
  const next = () => setPage((value) => (value + 1) % PAGES.length);

  return (
    <div className="act le">
      <div className="act-head">
        <h3 className="act-title">Entre les pages</h3>
        <p className="act-sub">
          Un livre ouvert, quelques pensées glanées au fil des lectures. Tourne la page pour découvrir la suivante.
        </p>
      </div>

      <div className="le-stage">
        <div className="le-book">
          <div className="le-page le-page--left" aria-hidden="true">
            <p className="le-chapter">Carnet de lecture</p>
            <p className="le-number">{pad(page + 1)}</p>
            <p className="le-of">sur {pad(PAGES.length)}</p>
            <span className="le-rule" />
            <p className="le-ornament">Entre les pages</p>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.button
              key={page}
              type="button"
              className="le-page le-page--right"
              onClick={next}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ rotateY: -105, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              aria-label={`Page ${page + 1} sur ${PAGES.length} : tourner la page`}
            >
              <span className="le-quote">« {current.text} »</span>
              <span className="le-foot">
                <span className="le-source">{current.source}</span>
                <span className="le-turn">
                  Tourner la page
                  <svg viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M1 6h17M13 1l5 5-5 5" />
                  </svg>
                </span>
              </span>
            </motion.button>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
