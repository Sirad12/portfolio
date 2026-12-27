import { useMemo, useState } from "react";
import BlurText from "../BlurText";
import FadeContent from "../FadeContent";
import PillNav from "../PillNav";
import AnimatedList from "../AnimatedList";
import { STACK_CATEGORIES } from "../../data.js";
import "./DataLab.css";

const TITLE_STEP = {
  animateBy: "words",
  delay: 70,
  stepDuration: 0.4,
  blur: 12,
  distance: 36,
  threshold: 0.2,
};

const ALL_TOOLS = { id: "all", title: "Tout voir", tools: STACK_CATEGORIES.flatMap((category) => category.tools) };

const PILL_ITEMS = [
  { id: ALL_TOOLS.id, label: ALL_TOOLS.title },
  ...STACK_CATEGORIES.map((category) => ({ id: category.id, label: category.title })),
];

export default function DataLab() {
  const [categoryId, setCategoryId] = useState(ALL_TOOLS.id);
  const category = categoryId === ALL_TOOLS.id ? ALL_TOOLS : STACK_CATEGORIES.find((item) => item.id === categoryId) ?? ALL_TOOLS;

  const tools = useMemo(
    () => category.tools.map((tool) => ({ id: tool.name, title: tool.name, image: tool.logo })),
    [category]
  );

  return (
    <section id="stack" className="stack" aria-labelledby="stack-heading">
      <div className="stack-canvas">
        <header className="stack-head">
          <FadeContent className="stack-reveal" blur={4} duration={0.8} threshold={0.2}>
            <p className="stack-eyebrow">
              <span className="stack-eyebrow__dot" aria-hidden="true" />
              Stack technique
            </p>
          </FadeContent>

          <div className="stack-title" role="heading" aria-level={2} id="stack-heading">
            <BlurText className="stack-title__line" text="Ma stack technique," {...TITLE_STEP} />
            <BlurText
              className="stack-title__line stack-title__line--accent"
              text="de la donnée au déploiement."
              {...TITLE_STEP}
            />
          </div>

          <FadeContent className="stack-reveal stack-lead" blur={5} duration={1} delay={0.05} threshold={0.15}>
            <p>
              Parcours les cinq catégories et découvre les technologies que j’ai pratiquées en formation et à travers
              mes projets.
            </p>
          </FadeContent>
        </header>

        <div className="stack-picker">
          <PillNav
            items={PILL_ITEMS}
            defaultActiveIndex={0}
            onItemClick={(item) => setCategoryId(item.id)}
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
            ariaLabel="Catégories de technologies"
            style={{
              "--pn-x": "11px",
              "--pn-font": "12.5px",
              "--pn-h": "46px",
              "--pn-shadow": "0 20px 38px -26px rgba(64, 40, 150, 0.55)",
              "--pn-pill-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 8px 18px -10px rgba(64, 40, 150, 0.55)",
              "--pn-tile": "linear-gradient(180deg, rgba(255, 255, 255, 0.94) 0%, rgba(244, 240, 255, 0.9) 100%)",
              "--pn-tile-rim":
                "inset 0 0 0 1px rgba(91, 63, 209, 0.09), inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 4px 10px -6px rgba(64, 40, 150, 0.28)"
            }}
          />
        </div>

        <p className="sr-only" aria-live="polite">
          {category.title} : {category.tools.length} technologies
        </p>

        <div className="stack-grid-wrap" role="group" aria-label={`Technologies — ${category.title}`}>
          <AnimatedList
            items={tools}
            animation="fade"
            stagger={0.04}
            selectOnHover={false}
            enableArrowNavigation={false}
            showGradients={false}
            displayScrollbar={false}
            frame={false}
            maxHeight="none"
            width="100%"
            gap={10}
            radius={16}
            className="stack-grid"
            renderItem={(entry) => (
              <span className="stack-tile">
                <span className="stack-tile__logo">
                  <img src={entry.image} alt="" draggable="false" />
                </span>
                <span className="stack-tile__name">{entry.title}</span>
              </span>
            )}
          />
        </div>
      </div>
    </section>
  );
}
