import { useState } from "react";

const ROWS = 10;
const STITCHES = 12;
const STITCH_W = 13;
const ROW_H = 14;
const LEFT = 176;
const TOP = 50;

const ROW_COLORS = [
  "#8b6cf6",
  "#8b6cf6",
  "#ffc53d",
  "#d7b4ff",
  "#d7b4ff",
  "#9fe3cf",
  "#8b6cf6",
  "#ffc53d",
  "#ffc53d",
  "#8b6cf6",
];

const FINISHED = "L’ouvrage est terminé : dix rangs, mailles après mailles.";
const HINTS = [
  "Clique sur l’ouvrage pour tricoter le premier rang.",
  "Un clic sur l’ouvrage, et le rang suivant se tricote tout seul.",
];

export default function Tricot() {
  const [rows, setRows] = useState(0);
  const done = rows === ROWS;
  const needleY = TOP + rows * ROW_H - 2;
  const thread = `M 122 184 C 152 198, 126 ${needleY + 22}, 150 ${needleY + 9}`;

  const knit = () => setRows((current) => Math.min(current + 1, ROWS));

  return (
    <div className="act tr">
      <div className="act-head">
        <h3 className="act-title">Au fil des mailles</h3>
        <p className="act-sub">
          Une pelote, deux aiguilles, et un ouvrage qui grandit rang après rang. Chaque clic tricote le rang suivant.
        </p>
      </div>

      <div className="tr-layout">
        <button
          type="button"
          className="tr-canvas"
          onClick={knit}
          disabled={done}
          aria-label={done ? "Ouvrage terminé" : `Tricoter un rang (${rows} sur ${ROWS})`}
        >
          <svg viewBox="0 0 440 260" className="tr-svg" aria-hidden="true">
            <ellipse cx="254" cy="206" rx="132" ry="18" fill="rgba(91, 63, 209, 0.07)" />

            <g className="tr-ball" transform="translate(84 170)">
              <circle r="42" fill="#ece4ff" stroke="#8b6cf6" strokeWidth="2" />
              <g fill="none" stroke="#8b6cf6" strokeWidth="2.2" strokeLinecap="round" opacity="0.6">
                <path d="M-36 -12 C -20 -30 8 -34 28 -20" />
                <path d="M-41 4 C -24 -12 6 -16 38 -4" />
                <path d="M-38 20 C -18 6 12 4 40 14" />
                <path d="M-26 32 C -10 22 14 20 32 26" />
              </g>
              <circle r="42" fill="none" stroke="#8b6cf6" strokeWidth="2" />
            </g>

            <path className="tr-thread" d={thread} />

            {Array.from({ length: rows }, (_, r) => (
              <g key={r}>
                {Array.from({ length: STITCHES }, (_, s) => {
                  const x = LEFT + s * STITCH_W;
                  const y = TOP + r * ROW_H;
                  return (
                    <path
                      key={s}
                      className="tr-stitch"
                      style={{ animationDelay: `${s * 18}ms` }}
                      d={`M ${x} ${y} L ${x + STITCH_W / 2} ${y + ROW_H - 2} L ${x + STITCH_W} ${y}`}
                      fill="none"
                      stroke={ROW_COLORS[r]}
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  );
                })}
              </g>
            ))}

            <g className="tr-needles" style={{ transform: `translateY(${needleY}px)` }}>
              <g className="tr-needles__inner">
                <line x1="360" y1="30" x2="160" y2="14" stroke="#8b6cf6" strokeWidth="5" strokeLinecap="round" />
                <line x1="360" y1="-8" x2="148" y2="8" stroke="#b9a3f2" strokeWidth="5" strokeLinecap="round" />
                <circle cx="360" cy="-8" r="6" fill="#ffc53d" />
                <circle cx="360" cy="30" r="6" fill="#ffc53d" />
              </g>
            </g>
          </svg>
        </button>

        <div className="tr-side">
          <p className="tr-progress" aria-live="polite">
            <span className="tr-progress__label">Rang</span>
            <span className="tr-progress__value">{rows}</span>
            <span className="tr-progress__total">/ {ROWS}</span>
          </p>
          <div className="tr-meter" aria-hidden="true">
            <span className="tr-meter__fill" style={{ transform: `scaleX(${rows / ROWS})` }} />
          </div>
          <p className="tr-hint">{done ? FINISHED : HINTS[rows === 0 ? 0 : 1]}</p>
          {rows > 0 && (
            <button type="button" className="act-btn" onClick={() => setRows(0)}>
              Détricoter
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
