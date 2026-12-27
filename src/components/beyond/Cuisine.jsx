import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const INGREDIENTS = [
  { id: "riz", name: "Riz parfumé", note: "La base de l’assiette", color: "#f3e3c3", x: 160, y: 170, rotate: 0 },
  { id: "poisson", name: "Poisson mijoté", note: "Le cœur du plat", color: "#ffcdb8", x: 158, y: 158, rotate: -10 },
  { id: "tomate", name: "Tomate fraîche", note: "Une pointe d’acidité", color: "#ff8a65", x: 212, y: 122, rotate: 0 },
  { id: "carotte", name: "Carotte fondante", note: "Une douceur sucrée", color: "#ffb066", x: 104, y: 194, rotate: 28 },
  { id: "oignon", name: "Oignon confit", note: "Le parfum de base", color: "#e6d6ff", x: 116, y: 120, rotate: -16 },
  { id: "piment", name: "Piment doux", note: "Juste ce qu’il faut", color: "#ef6f5b", x: 214, y: 198, rotate: 22 },
];

function IngredientArt({ id }) {
  if (id === "riz") {
    return (
      <>
        <circle r="56" fill="#fff5e0" stroke="#d9b77a" strokeWidth="1.6" />
        <g fill="none" stroke="#d9b77a" strokeWidth="1.4" strokeLinecap="round" opacity="0.75">
          <path d="M-30 -20 q 5 -6 11 -1" />
          <path d="M6 -30 q 6 -4 10 2" />
          <path d="M20 14 q 6 -3 9 3" />
          <path d="M-22 18 q 5 -5 11 -1" />
          <path d="M-4 30 q 6 -4 10 2" />
          <path d="M-38 4 q 5 -5 10 0" />
          <path d="M30 -12 q 5 -4 9 1" />
          <path d="M-8 -4 q 6 -5 11 0" />
        </g>
      </>
    );
  }
  if (id === "poisson") {
    return (
      <>
        <path
          d="M-40 0 C -22 -24 16 -26 38 -2 C 24 16 -8 22 -32 12 C -38 8 -42 4 -40 0 Z"
          fill="#ffcdb8"
          stroke="#b4543a"
          strokeWidth="1.8"
        />
        <path d="M38 -2 L 60 -19 L 54 0 L 62 17 Z" fill="#ffcdb8" stroke="#b4543a" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="-22" cy="-4" r="2.6" fill="#1c1245" />
        <path d="M-8 -12 C -2 -4 -2 4 -8 12" fill="none" stroke="#b4543a" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M2 0 h 14 M8 -4 h 12 M8 4 h 12" fill="none" stroke="#b4543a" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      </>
    );
  }
  if (id === "tomate") {
    return (
      <>
        <circle r="21" fill="#ff8a65" stroke="#c4532f" strokeWidth="1.8" />
        <path d="M-12 2 C -10 -8 -2 -12 6 -11" fill="none" stroke="#ffd2c2" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
        <path
          d="M0 -22 l 4 7 l 8 -2 l -3 7 l 7 4 l -8 2 l 1 8 l -7 -4 l -5 6 l -1 -8 l -8 -1 l 6 -5 l -3 -8 l 7 1 Z"
          fill="#7bbf94"
          stroke="#3f7d5a"
          strokeWidth="1.3"
          strokeLinejoin="round"
          transform="translate(0 -2) scale(0.82)"
        />
      </>
    );
  }
  if (id === "carotte") {
    return (
      <>
        <path d="M-26 -8 L 16 -5 Q 36 0 16 5 L -26 8 Z" fill="#ffb066" stroke="#c77a2e" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M-12 -5 v 10 M0 -4 v 8 M12 -2 v 4" fill="none" stroke="#c77a2e" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        <path d="M-26 -3 C -34 -12 -44 -12 -48 -18 C -42 -8 -36 -3 -26 0 Z" fill="#7bbf94" stroke="#3f7d5a" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M-26 2 C -32 10 -40 12 -44 18 C -38 10 -34 5 -26 1 Z" fill="#7bbf94" stroke="#3f7d5a" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M-26 -1 C -36 -2 -44 2 -50 2 C -42 6 -34 3 -26 1 Z" fill="#7bbf94" stroke="#3f7d5a" strokeWidth="1.3" strokeLinejoin="round" />
      </>
    );
  }
  if (id === "oignon") {
    return (
      <>
        <circle r="21" fill="#efe3ff" stroke="#7a55d6" strokeWidth="1.8" />
        <path d="M-2 -24 C -6 -30 2 -32 4 -26" fill="none" stroke="#7a55d6" strokeWidth="2" strokeLinecap="round" />
        <path d="M-14 -7 C -10 -16 2 -18 9 -12" fill="none" stroke="#7a55d6" strokeWidth="1.3" strokeLinecap="round" opacity="0.8" />
        <path d="M-8 -1 C -5 -8 4 -9 8 -5" fill="none" stroke="#7a55d6" strokeWidth="1.3" strokeLinecap="round" opacity="0.8" />
        <path d="M-3 5 C -2 0 3 0 3 4" fill="none" stroke="#7a55d6" strokeWidth="1.3" strokeLinecap="round" opacity="0.8" />
      </>
    );
  }
  return (
    <>
      <path
        d="M-26 2 C -28 -14 -8 -22 8 -15 C 26 -7 30 6 20 12 C 8 19 -16 15 -26 2 Z"
        fill="#ef6f5b"
        stroke="#b33f30"
        strokeWidth="1.8"
      />
      <path d="M-8 -12 C 0 -13 8 -9 12 -3" fill="none" stroke="#ffd2c2" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
      <path d="M-24 2 C -32 -4 -36 -12 -32 -18" fill="none" stroke="#5fa87c" strokeWidth="4" strokeLinecap="round" />
    </>
  );
}

export default function Cuisine() {
  const [onPlate, setOnPlate] = useState([]);
  const count = onPlate.length;
  const cooking = count >= 3;
  const complete = count === INGREDIENTS.length;
  const ordered = onPlate.includes("riz") ? ["riz", ...onPlate.filter((id) => id !== "riz")] : onPlate;

  const toggle = (id) => {
    setOnPlate((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  };

  let status = "L’assiette est encore vide.";
  if (complete) status = "Tous les ingrédients sont réunis.";
  else if (cooking) status = "Ça mijote doucement…";
  else if (count > 0) status = "La composition commence…";

  return (
    <div className="act cu">
      <div className="act-head">
        <h3 className="act-title">En cuisine</h3>
        <p className="act-sub">
          Une thiéboudienne se compose ingrédient après ingrédient. Clique sur un ingrédient pour l’ajouter ou le
          retirer de l’assiette.
        </p>
      </div>

      <div className="cu-layout">
        <div className="cu-plate">
          <div className="cu-plate-stage">
            <svg viewBox="0 0 320 320" className="cu-plate-svg" role="img" aria-label={`Assiette en cours de composition : ${count} ingrédient${count > 1 ? "s" : ""} sur ${INGREDIENTS.length}`}>
              <circle cx="160" cy="160" r="150" fill="#fffdf9" stroke="rgba(28, 18, 69, 0.12)" strokeWidth="1.5" />
              <circle cx="160" cy="160" r="126" fill="#f6f1ff" stroke="rgba(91, 63, 209, 0.16)" strokeWidth="1.5" />
              <circle cx="160" cy="160" r="98" fill="#fffdf9" stroke="rgba(28, 18, 69, 0.08)" strokeWidth="1.2" />

              <AnimatePresence>
                {ordered.map((id) => {
                  const item = INGREDIENTS.find((entry) => entry.id === id);
                  return (
                    <g key={id} transform={`translate(${item.x} ${item.y}) rotate(${item.rotate})`}>
                      <motion.g
                        style={{ transformBox: "fill-box", transformOrigin: "center" }}
                        initial={{ opacity: 0, scale: 0.55 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <IngredientArt id={id} />
                      </motion.g>
                    </g>
                  );
                })}
              </AnimatePresence>

              <g className={`cu-steam${cooking ? " is-on" : ""}`} aria-hidden="true">
                <path d="M138 100 c -8 -10 8 -17 0 -28 c -6 -8 5 -13 0 -21" />
                <path d="M160 92 c -8 -11 8 -18 0 -30 c -6 -8 5 -14 0 -22" />
                <path d="M182 100 c -8 -10 8 -17 0 -28 c -6 -8 5 -13 0 -21" />
              </g>
            </svg>

            <div className="cu-ready-slot">
              <AnimatePresence>
                {complete && (
                  <motion.p
                    className="cu-ready"
                    role="status"
                    initial={{ opacity: 0, y: 10, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="cu-ready__icon" aria-hidden="true">
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3.4 8.4 3 3 6.2-6.6" /></svg>
                    </span>
                    <span className="cu-ready__text">
                      <strong>Votre plat est prêt !</strong>
                      <span>La thiéboudienne peut être partagée.</span>
                    </span>
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          <p className="cu-status" aria-live="polite">
            <span className={`cu-status__dot${complete ? " is-done" : ""}`} aria-hidden="true" />
            {status} <span className="cu-status__count">{count} / {INGREDIENTS.length}</span>
          </p>
        </div>

        <div className="cu-list">
          <p className="cu-list__label">Ingrédients</p>
          <div className="cu-list__grid">
            {INGREDIENTS.map((item) => {
              const added = onPlate.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`cu-item${added ? " is-added" : ""}`}
                  aria-pressed={added}
                  onClick={() => toggle(item.id)}
                >
                  <span className="cu-item__swatch" style={{ "--cu-swatch": item.color }} aria-hidden="true" />
                  <span className="cu-item__text">
                    <span className="cu-item__name">{item.name}</span>
                    <span className="cu-item__note">{item.note}</span>
                  </span>
                  <span className="cu-item__mark" aria-hidden="true">
                    {added ? (
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3.4 8.4 3 3 6.2-6.6" /></svg>
                    ) : (
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M8 3.4v9.2M3.4 8h9.2" /></svg>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          {count > 0 && (
            <button type="button" className="act-btn cu-clear" onClick={() => setOnPlate([])}>
              Vider l’assiette
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
