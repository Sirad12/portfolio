import { useId, useState } from "react";

const PALETTES = {
  collines: [
    { name: "Lavande", hex: "#d7b4ff" },
    { name: "Violet", hex: "#8b6cf6" },
    { name: "Vert menthe", hex: "#9fe3cf" },
    { name: "Vert sapin", hex: "#6fbf94" },
    { name: "Jaune lune", hex: "#ffc53d" },
    { name: "Pêche", hex: "#ffb59e" },
    { name: "Terracotta", hex: "#ec8a6f" },
    { name: "Brun bois", hex: "#b98a63" },
  ],
  cafe: [
    { name: "Café", hex: "#8a5a3c" },
    { name: "Crème", hex: "#f3e3c3" },
    { name: "Sable", hex: "#dfbd93" },
    { name: "Caramel", hex: "#c9915f" },
    { name: "Rose poudré", hex: "#ffb59e" },
    { name: "Corail", hex: "#ef8f7a" },
    { name: "Jaune miel", hex: "#ffc53d" },
    { name: "Violet", hex: "#8b6cf6" },
  ],
};

const DRAWINGS = [
  { id: "collines", title: "Nuit sur les collines" },
  { id: "cafe", title: "Un café, un carnet" },
];

function DrawingHills({ zone, clip }) {
  return (
    <svg viewBox="0 0 400 280" className="co-svg" role="group" aria-label="Dessin à colorier : Nuit sur les collines">
      <defs>
        <clipPath id={clip}>
          <rect x="8" y="8" width="384" height="264" rx="18" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`} stroke="#1c1245" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <rect {...zone("ciel", "le ciel")} x="8" y="8" width="384" height="264" />

        <g fill="#1c1245" stroke="none" opacity="0.32" pointerEvents="none">
          {[[64, 48, 1], [112, 86, 0.8], [232, 40, 1], [350, 112, 0.8], [46, 118, 0.8], [188, 70, 0.7]].map(([x, y, s], i) => (
            <path
              key={i}
              d="M0 -4.5 L1.2 -1.2 L4.5 0 L1.2 1.2 L0 4.5 L-1.2 1.2 L-4.5 0 L-1.2 -1.2 Z"
              transform={`translate(${x} ${y}) scale(${s})`}
            />
          ))}
        </g>

        <circle {...zone("lune", "la lune")} cx="300" cy="76" r="30" />
        <path d="M287 62 A 16 16 0 0 1 287 90" fill="none" strokeWidth="1.2" opacity="0.45" pointerEvents="none" />

        <g fill="none" strokeWidth="1.4" opacity="0.5" pointerEvents="none">
          <path d="M196 96 q 6 -7 12 0 q 6 -7 12 0" />
          <path d="M228 78 q 4 -5 8 0 q 4 -5 8 0" />
        </g>

        <path
          {...zone("colline-arriere", "la colline lointaine")}
          d="M8 204 C 74 150 148 148 210 182 C 268 214 332 158 392 174 L 392 272 L 8 272 Z"
        />

        <rect {...zone("cheminee", "la cheminée")} x="174" y="116" width="12" height="28" rx="1.5" />
        <path d="M180 110 c -7 -7 6 -11 0 -19 c -6 -7 5 -10 0 -17" fill="none" strokeWidth="1.3" opacity="0.45" pointerEvents="none" />

        <path {...zone("toit", "le toit")} d="M106 152 L 154 110 L 202 152 Z" />
        <rect {...zone("maison", "la maison")} x="117" y="152" width="74" height="60" rx="2" />
        <rect {...zone("porte", "la porte")} x="145" y="180" width="18" height="32" rx="2" />
        <circle cx="159" cy="197" r="1.6" fill="#1c1245" stroke="none" pointerEvents="none" />
        <rect {...zone("fenetre", "la fenêtre")} x="171" y="164" width="15" height="15" rx="2" />
        <path d="M178.5 164 v15 M171 171.5 h15" fill="none" strokeWidth="1" opacity="0.5" pointerEvents="none" />

        <rect {...zone("tronc", "le tronc")} x="58" y="192" width="11" height="42" rx="3" />
        <path
          {...zone("feuillage", "le feuillage")}
          d="M40 186 C 30 168 44 148 64 148 C 70 130 98 128 106 148 C 126 152 130 176 114 188 C 110 198 98 202 88 198 L 52 200 C 44 198 40 192 40 186 Z"
        />

        <path
          {...zone("colline-avant", "la colline")}
          d="M8 236 C 88 206 168 228 238 240 C 304 252 352 224 392 232 L 392 272 L 8 272 Z"
        />
      </g>
      <rect x="8" y="8" width="384" height="264" rx="18" fill="none" stroke="#1c1245" strokeWidth="1.6" opacity="0.85" pointerEvents="none" />
    </svg>
  );
}

function DrawingStillLife({ zone, clip }) {
  return (
    <svg viewBox="0 0 400 280" className="co-svg" role="group" aria-label="Dessin à colorier : Un café, un carnet">
      <defs>
        <clipPath id={clip}>
          <rect x="8" y="8" width="384" height="264" rx="18" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`} stroke="#1c1245" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <rect {...zone("fond", "le fond")} x="8" y="8" width="384" height="264" />
        <rect {...zone("table", "la table")} x="8" y="190" width="384" height="82" />

        <g fill="none" strokeWidth="1.4" opacity="0.5" pointerEvents="none">
          <path d="M112 132 c -8 -9 7 -14 0 -24 c -6 -8 5 -12 0 -20" />
          <path d="M132 126 c -7 -8 6 -12 0 -21 c -5 -7 4 -11 0 -17" />
          <path d="M152 132 c -8 -9 7 -14 0 -24 c -6 -8 5 -12 0 -20" />
        </g>

        <ellipse {...zone("soucoupe", "la soucoupe")} cx="128" cy="208" rx="64" ry="15" />
        <path {...zone("tasse", "la tasse")} d="M84 148 L 172 148 C 172 184 158 200 128 200 C 98 200 84 184 84 148 Z" />
        <ellipse {...zone("cafe", "le café")} cx="128" cy="150" rx="40" ry="8" />
        <path {...zone("anse", "l’anse")} d="M172 156 C 200 154 202 192 172 190 L 172 181 C 190 181 189 164 172 165 Z" />

        <g transform="rotate(-5 296 216)">
          <rect {...zone("pages", "les pages")} x="222" y="204" width="148" height="32" rx="4" />
          <rect {...zone("couverture", "la couverture")} x="216" y="190" width="148" height="34" rx="4" />
          <path d="M240 196 v20 M352 196 v20" fill="none" strokeWidth="1.1" opacity="0.45" pointerEvents="none" />
          <rect {...zone("marque-page", "le marque-page")} x="250" y="188" width="9" height="40" rx="1.5" />
        </g>
      </g>
      <rect x="8" y="8" width="384" height="264" rx="18" fill="none" stroke="#1c1245" strokeWidth="1.6" opacity="0.85" pointerEvents="none" />
    </svg>
  );
}

export default function Coloriage() {
  const clip = useId();
  const [drawingId, setDrawingId] = useState(DRAWINGS[0].id);
  const [colorByDrawing, setColorByDrawing] = useState(() =>
    Object.fromEntries(DRAWINGS.map((drawing) => [drawing.id, PALETTES[drawing.id][0].hex]))
  );
  const [fills, setFills] = useState({});
  const [history, setHistory] = useState([]);

  const prefix = `${drawingId}/`;
  const palette = PALETTES[drawingId];
  const color = colorByDrawing[drawingId];
  const setColor = (hex) => setColorByDrawing((current) => ({ ...current, [drawingId]: hex }));
  const currentColor = palette.find((entry) => entry.hex === color) ?? palette[0];
  const drawingTitle = DRAWINGS.find((drawing) => drawing.id === drawingId)?.title ?? "";
  const canUndo = history.some((entry) => entry.key.startsWith(prefix));
  const canReset = Object.keys(fills).some((key) => key.startsWith(prefix));

  const paint = (zoneId) => {
    const key = `${prefix}${zoneId}`;
    if (fills[key] === color) return;
    setHistory((current) => [...current, { key, prev: fills[key] }]);
    setFills((current) => ({ ...current, [key]: color }));
  };

  const undo = () => {
    let lastIndex = -1;
    for (let i = history.length - 1; i >= 0; i -= 1) {
      if (history[i].key.startsWith(prefix)) {
        lastIndex = i;
        break;
      }
    }
    if (lastIndex === -1) return;
    const entry = history[lastIndex];
    setHistory((current) => current.filter((_, index) => index !== lastIndex));
    setFills((current) => {
      const next = { ...current };
      if (entry.prev) next[entry.key] = entry.prev;
      else delete next[entry.key];
      return next;
    });
  };

  const reset = () => {
    setHistory((current) => current.filter((entry) => !entry.key.startsWith(prefix)));
    setFills((current) => {
      const next = {};
      Object.keys(current).forEach((key) => {
        if (!key.startsWith(prefix)) next[key] = current[key];
      });
      return next;
    });
  };

  const zone = (zoneId, label) => {
    const key = `${prefix}${zoneId}`;
    const filled = fills[key];
    return {
      className: `co-zone${filled ? " is-filled" : ""}`,
      style: filled ? { fill: filled } : undefined,
      role: "button",
      tabIndex: 0,
      "aria-label": `Colorier : ${label}`,
      "aria-pressed": Boolean(filled),
      onClick: () => paint(zoneId),
      onKeyDown: (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          paint(zoneId);
        }
      },
    };
  };

  return (
    <div className="act co">
      <div className="act-head">
        <h3 className="act-title">L’atelier des couleurs</h3>
        <p className="act-sub">
          Choisis une teinte dans la palette, puis clique sur les zones du dessin pour le colorier à ta façon.
        </p>
      </div>

      <div className="co-layout">
        <div className="co-paper">
          {drawingId === "collines" ? (
            <DrawingHills zone={zone} clip={clip} />
          ) : (
            <DrawingStillLife zone={zone} clip={clip} />
          )}
        </div>

        <aside className="co-side">
          <div className="co-group">
            <p className="co-label">Palette</p>
            <p className="co-palette-note">Couleurs choisies pour ce dessin</p>
            <div className="co-palette" role="group" aria-label={`Palette de couleurs — ${drawingTitle}`}>
              {palette.map((entry) => (
                <button
                  key={entry.hex}
                  type="button"
                  className={`co-swatch${color === entry.hex ? " is-active" : ""}`}
                  style={{ "--sw": entry.hex }}
                  aria-pressed={color === entry.hex}
                  aria-label={entry.name}
                  title={entry.name}
                  onClick={() => setColor(entry.hex)}
                />
              ))}
            </div>
            <p className="co-current" aria-live="polite">
              Teinte choisie : <strong>{currentColor.name}</strong>
            </p>
          </div>

          <div className="co-group">
            <p className="co-label">Dessins</p>
            <div className="co-drawings" role="group" aria-label="Choix du dessin">
              {DRAWINGS.map((drawing) => (
                <button
                  key={drawing.id}
                  type="button"
                  className={`co-tab${drawingId === drawing.id ? " is-active" : ""}`}
                  aria-pressed={drawingId === drawing.id}
                  onClick={() => setDrawingId(drawing.id)}
                >
                  {drawing.title}
                </button>
              ))}
            </div>
          </div>

          <div className="co-actions">
            <button type="button" className="act-btn" onClick={undo} disabled={!canUndo}>
              Annuler
            </button>
            <button type="button" className="act-btn" onClick={reset} disabled={!canReset}>
              Recommencer
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
