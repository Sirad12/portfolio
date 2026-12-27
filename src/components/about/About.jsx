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
            <p className="about-eyebrow">
              <span className="about-eyebrow__dot" aria-hidden="true" />
              À propos
            </p>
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
            <FadeContent className="about-reveal about-info__section" blur={4} duration={0.9} delay={0.05} threshold={0.15}>
              <p className="about-info__caption">Formation</p>
              <ul className="about-info__list">
                <li className="about-info__item">
                  <span className="about-info__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m12 4.5 9.5 4.2-9.5 4.2-9.5-4.2L12 4.5Z" />
                      <path d="M6.4 11v4c0 1.7 2.5 2.9 5.6 2.9s5.6-1.2 5.6-2.9v-4" />
                      <path d="M21.5 8.7v5.1" />
                    </svg>
                  </span>
                  <div className="about-info__body">
                    <h3 className="about-info__title">Licence 3 Informatique.</h3>
                    <p className="about-info__sub">Option Big Data · Dakar Institute of Technology.</p>
                  </div>
                </li>
              </ul>
            </FadeContent>

            <FadeContent className="about-reveal about-info__section" blur={4} duration={0.9} delay={0.1} threshold={0.15}>
              <p className="about-info__caption">Distinctions</p>
              <ul className="about-info__list">
                <li className="about-info__item">
                  <span className="about-info__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="9.2" r="5.3" />
                      <path d="m9.7 9.3 1.6 1.6 3-3.2" />
                      <path d="m8.6 13.5-1.5 6.5 4.9-2.5 4.9 2.5-1.5-6.5" />
                    </svg>
                  </span>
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
                </li>
              </ul>
            </FadeContent>

            <FadeContent className="about-reveal about-info__section" blur={4} duration={0.9} delay={0.15} threshold={0.15}>
              <p className="about-info__caption">Langues</p>
              <ul className="about-info__list">
                <li className="about-info__item">
                  <span className="about-info__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="8.5" />
                      <path d="M3.6 12h16.8" />
                      <path d="M12 3.5c2.6 2.3 4 5.2 4 8.5s-1.4 6.2-4 8.5c-2.6-2.3-4-5.2-4-8.5s1.4-6.2 4-8.5Z" />
                    </svg>
                  </span>
                  <div className="about-info__body">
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
                  </div>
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