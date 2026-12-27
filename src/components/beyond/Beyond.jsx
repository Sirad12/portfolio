import { useState } from "react";
import BlurText from "../BlurText";
import FadeContent from "../FadeContent";
import PillNav from "../PillNav";
import Cuisine from "./Cuisine";
import Tricot from "./Tricot";
import Lecture from "./Lecture";
import Coloriage from "./Coloriage";
import "./Beyond.css";

const TITLE_STEP = {
  animateBy: "words",
  delay: 70,
  stepDuration: 0.4,
  blur: 12,
  distance: 36,
  threshold: 0.2,
};

const ACTIVITIES = [
  { id: "cuisine", label: "En cuisine", Component: Cuisine },
  { id: "tricot", label: "Au fil des mailles", Component: Tricot },
  { id: "lecture", label: "Entre les pages", Component: Lecture },
  { id: "coloriage", label: "L’atelier des couleurs", Component: Coloriage },
];

const PILL_ITEMS = ACTIVITIES.map(({ id, label }) => ({ id, label }));

export default function Beyond() {
  const [activityId, setActivityId] = useState(ACTIVITIES[0].id);

  return (
    <section id="au-dela" className="beyond" aria-labelledby="beyond-heading">
      <div className="beyond-canvas">
        <header className="beyond-head">
          <FadeContent className="beyond-reveal" blur={4} duration={0.8} threshold={0.2}>
            <p className="beyond-eyebrow">
              <span className="beyond-eyebrow__dot" aria-hidden="true" />
              Au-delà de l’écran
            </p>
          </FadeContent>

          <div className="beyond-title" role="heading" aria-level={2} id="beyond-heading">
            <BlurText className="beyond-title__line" text="En dehors du code," {...TITLE_STEP} />
            <BlurText
              className="beyond-title__line beyond-title__line--accent"
              text="je crée aussi à la main."
              {...TITLE_STEP}
            />
          </div>

          <FadeContent className="beyond-reveal beyond-lead" blur={5} duration={1} delay={0.05} threshold={0.15}>
            <p>
              Cuisine, tricot, lecture et coloriage : quatre gestes du quotidien qui nourrissent ma curiosité autant
              que mes projets.
            </p>
          </FadeContent>
        </header>

        <div className="beyond-picker">
          <PillNav
            items={PILL_ITEMS}
            defaultActiveIndex={0}
            onItemClick={(item) => setActivityId(item.id)}
            theme="light"
            size="md"
            surface="glass"
            hoverEffect="fill"
            indicator="pill"
            highlightColor="#5b3fd1"
            highlightTextColor="#ffffff"
            textColor="#1c1245"
            barColor="rgba(255, 255, 255, 0.72)"
            bounce={0.15}
            stretch={0.4}
            intro={false}
            collapse="auto"
            ariaLabel="Activités en dehors du code"
            style={{
              "--pn-x": "14px",
              "--pn-font": "13px",
              "--pn-h": "46px",
              "--pn-shadow": "0 20px 38px -26px rgba(64, 40, 150, 0.55)",
              "--pn-pill-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 8px 18px -10px rgba(64, 40, 150, 0.55)",
              "--pn-tile": "linear-gradient(180deg, rgba(255, 255, 255, 0.94) 0%, rgba(244, 240, 255, 0.9) 100%)",
              "--pn-tile-rim":
                "inset 0 0 0 1px rgba(91, 63, 209, 0.09), inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 4px 10px -6px rgba(64, 40, 150, 0.28)"
            }}
          />
        </div>

        <div className="beyond-stage">
          {ACTIVITIES.map(({ id, label, Component }) => (
            <div
              key={id}
              className={`beyond-panel beyond-panel--${id}${id === activityId ? " is-active" : ""}`}
              role="region"
              aria-label={label}
            >
              <Component />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
