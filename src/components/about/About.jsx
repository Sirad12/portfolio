import BlurText from "../BlurText";
import FadeContent from "../FadeContent";
import "./About.css";

const TITLE_STEP = {
  animateBy: "words",
  delay: 70,
  stepDuration: 0.4,
  blur: 12,
  distance: 36,
  threshold: 0.2,
};

export default function About() {
  return (
    <section id="apropos" className="about">
      <div className="about-canvas">
        <header className="about-head">
          <FadeContent className="about-reveal" blur={4} duration={0.8} threshold={0.2}>
            <p className="about-eyebrow">À propos</p>
          </FadeContent>

          <div className="about-title" role="heading" aria-level={2}>
            <BlurText className="about-title__line" text="Derrière les données," {...TITLE_STEP} />
            <BlurText
              className="about-title__line about-title__line--accent"
              text="une curiosité sans limite."
              {...TITLE_STEP}
            />
          </div>
        </header>

        <div className="about-story">
          <div className="about-info">
            <FadeContent
              className="about-reveal about-info__section about-info__section--formation"
              blur={4}
              duration={0.9}
              delay={0.05}
              threshold={0.15}
            >
              <div className="about-formation__top">
                <p className="about-info__caption">Formation</p>
                <p className="about-info__period">2024 — en cours</p>
              </div>
              <div className="about-formation__mono" aria-hidden="true">
                L3
              </div>
              <h3 className="about-info__title">Licence 3 Informatique.</h3>
              <p className="about-info__sub">Option Big Data.</p>
              <p className="about-info__sub">Dakar Institute of Technology.</p>
            </FadeContent>

            <FadeContent
              className="about-reveal about-info__section about-info__section--distinctions"
              blur={4}
              duration={0.9}
              delay={0.1}
              threshold={0.15}
            >
              <p className="about-info__caption">Distinctions</p>
              <div className="about-info__body">
                <h3 className="about-info__title">AWS Educate.</h3>
                <p className="about-info__sub">Badges obtenus · 2025.</p>
                <a
                  className="about-info__link"
                  href="https://www.credly.com/users/ndeye-sira-dia/badges"
                  target="_blank"
                  rel="noreferrer"
                >
                  Voir mes badges
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
                  </svg>
                </a>
              </div>
            </FadeContent>

            <FadeContent
              className="about-reveal about-info__section about-info__section--langs"
              blur={4}
              duration={0.9}
              delay={0.15}
              threshold={0.15}
            >
              <p className="about-info__caption">Langues</p>
              <ul className="about-langs">
                <li className="about-lang">
                  <span className="about-lang__name">Wolof</span>
                  <span className="about-lang__level">Langue maternelle</span>
                </li>
                <li className="about-lang">
                  <span className="about-lang__name">Français</span>
                  <span className="about-lang__level">Courant</span>
                </li>
                <li className="about-lang">
                  <span className="about-lang__name">Anglais</span>
                  <span className="about-lang__level">B2</span>
                </li>
              </ul>
            </FadeContent>
          </div>

          <div className="about-text">
            <FadeContent className="about-reveal about-lead" blur={5} duration={1} delay={0.05} threshold={0.15}>
              <p>
                Je m’intéresse à la donnée dans ce qu’elle a de plus concret : ce qui se passe avant qu’elle devienne un
                graphique, un modèle ou une décision.
              </p>
            </FadeContent>

            <FadeContent className="about-reveal about-p2" blur={4} duration={0.95} delay={0.05} threshold={0.15}>
              <p>
                Au fil de ma formation en Informatique, avec une spécialisation en Big Data, j’ai exploré différentes
                étapes de cette chaîne : collecte, traitement, pipelines, bases de données, analyse, visualisation et
                machine learning.
              </p>
            </FadeContent>

            <FadeContent className="about-reveal about-p3" blur={4} duration={0.95} delay={0.1} threshold={0.15}>
              <p>
                Mes projets sont avant tout une façon d’apprendre en faisant. Une idée simple peut rapidement devenir un
                problème d’architecture, de données ou de code — et c’est souvent là que ça devient intéressant. J’aime
                comprendre comment les choses fonctionnent, chercher pourquoi elles ne fonctionnent plus, puis construire
                une solution qui tient réellement la route.
              </p>
            </FadeContent>
          </div>
        </div>
      </div>
    </section>
  );
}