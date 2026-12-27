import { motion } from "motion/react";
import Aurora from "../Aurora";
import BlurText from "../BlurText";
import "./Hero.css";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Sirad12",
    external: true,
    icon: (
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/sira-dia",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z" />
      </svg>
    ),
  },
  {
    label: "M’écrire par e-mail",
    aria: "M’écrire par e-mail (ouvre Gmail dans un nouvel onglet)",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=siradia167@gmail.com",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
];

const cvUrl = `${import.meta.env.BASE_URL}CV_Ndeye_Sira_Dia.pdf`;
const avatarUrl = `${import.meta.env.BASE_URL}avatar.png`;

export default function Hero({ heroRef }) {
  return (
    <header id="accueil" ref={heroRef} className="hero">
      <div className="fond" aria-hidden="true">
        <Aurora colorStops={["#ffc53d", "#d7b4ff", "#7be0c3"]} speed={0.5} />
      </div>

      <motion.h1 initial={{ x: -120, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: "spring" }}>
        Ndeye<br />Sira Dia
      </motion.h1>

      <div className="hero-avatar-wrap">
        <motion.img
          className="hero-avatar"
          src={avatarUrl}
          alt="Avatar de Sira"
          drag
          dragSnapToOrigin
          initial={{ y: 200, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          whileHover={{ rotate: 3, scale: 1.04 }}
        />
        <div className="hero-thought">
          <p className="hero-thought__bubble">À la recherche d’un stage en Data dès mai 2027</p>
          <span className="hero-thought__dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </div>
      </div>

      <div className="intro">
        <BlurText
          className="hero-slogan"
          text="Des données brutes aux systèmes qui les rendent utiles"
          animateBy="words"
          delay={120}
        />
        <BlurText
          className="hero-note"
          text="Pipelines, analyse, machine learning et projets concrets : je construis en apprenant, et j’apprends surtout en construisant."
          animateBy="words"
          delay={40}
          blur={8}
          distance={24}
        />
        <BlurText className="hero-role" text="Future ingénieure IA" animateBy="words" delay={120} />

        <div className="hero-actions">
          <a className="btn hero-cv" href={cvUrl} download>
            Télécharger mon CV
          </a>
          <ul className="hero-socials">
            {socials.map(({ label, aria, href, external, icon }) => (
              <li key={label}>
                <a
                  className="hero-social"
                  href={href}
                  aria-label={aria || label}
                  title={label}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  {icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
