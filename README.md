# Portfolio — Ndeye Sira Dia

Portfolio personnel de **Ndeye Sira Dia**, étudiante en Licence 3 Informatique (Big Data) à DIT Dakar.

Site en ligne : **https://sirad12.github.io/portfolio/**

Ce site présente mon parcours, ma stack technique et neuf projets réalisés autour de la donnée : applications web, pipelines de données, machine learning, cybersécurité et IA générative.

## Contenu du site

| Section | Contenu |
| --- | --- |
| Accueil | Présentation, CV téléchargeable, liens GitHub / LinkedIn / e-mail |
| À propos | Parcours, formation (Licence 3 Informatique · DIT Dakar), distinction AWS Educate, langues |
| Stack technique | 28 technologies réparties en 5 catégories (programmation, data science & machine learning, bases de données, data visualization, data engineering & deployment) |
| Projets | 9 projets : recherche, filtre par domaine, aperçu rapide et fiche détaillée (objectif, réalisation, résultats, stack, liens) |
| Activités | « Au-delà de l'écran » : quatre ateliers interactifs (cuisine, tricot, lecture, coloriage) |
| Contact | Coordonnées et formulaire d'envoi direct |

## Projets présentés

| # | Projet | Domaine | Dépôt | Démonstration |
| --- | --- | --- | --- | --- |
| 01 | Chatbot RAG — Bureau des Passeports | IA générative | [Chatbot-BDPP](https://github.com/Sirad12/Chatbot-BDPP) | [Démo](https://sirad12.github.io/Interface_ChatBot/) |
| 02 | Retail Sales Data Cleaning | Data Analysis | [retail-sales-data-cleaning](https://github.com/Sirad12/retail-sales-data-cleaning) | — |
| 03 | SenAlert — signalement citoyen & CI/CD | DevOps / CI-CD | [senalert-devops](https://github.com/senalert-devops) | — |
| 04 | Mobile Money Data Pipeline | Data Engineering | [mobile_money_pipeline](https://github.com/Sirad12/mobile_money_pipeline) | — |
| 05 | Xaalis — estimation de prix et d'état | Machine Learning | [Xaalis](https://github.com/Sirad12/Xaalis) | [Démo](https://sirad12.github.io/Xaalis/) |
| 06 | Sénégal Weather Intelligence | Data Engineering | [senegal-weather-intelligence](https://github.com/Sirad12/senegal-weather-intelligence) | — |
| 07 | Système de détection d'intrusions | Cybersécurité | [detection-intrusion-temps-reel](https://github.com/Sirad12/detection-intrusion-temps-reel) | — |
| 08 | Groupes — classification non supervisée | Machine Learning | [Groupes](https://github.com/Sirad12/Groupes) | [Démo](https://sirad12.github.io/Groupes/) |
| 09 | CoinAfrique — scraping et analyse des annonces | Web Scraping | [coinafrique](https://github.com/Sirad12/coinafrique) | [Démo](https://coinafrique.streamlit.app/) |

## Stack technique

- **React 18** + **Vite 5**
- **motion**, **GSAP**, **OGL** (fond Aurora)
- CSS pur, sans framework UI
- Composants React Bits : Aurora, BlurText, FadeContent, GooeyNav, PillNav, AnimatedList
- Déploiement : GitHub Pages via GitHub Actions

## Fonctionnalités

- Thème clair par défaut, thème sombre mémorisé dans le navigateur
- Animations discrètes, désactivées si `prefers-reduced-motion` est actif
- Mise en page responsive (mobile, tablette, desktop)
- Site entièrement en français
- Navigation au clavier, styles de focus visibles, libellés ARIA
- Formulaire de contact avec envoi direct via [FormSubmit](https://formsubmit.co) (sans backend), validation des champs et solutions de secours (ouverture dans Gmail, copie du message)

## Lancer le projet en local

Prérequis : Node.js 18 ou plus récent, avec npm.

```bash
npm install
npm run dev      # serveur de développement (http://localhost:5173)
npm run build    # build de production dans dist/
```

## Déploiement

Le déploiement est automatique via GitHub Actions (`.github/workflows/deploy.yml`) : chaque `push` sur la branche `master` installe les dépendances (`npm ci`), construit le site (`npm run build`) puis publie le dossier `dist/` sur GitHub Pages.

Prérequis dans le dépôt : **Settings → Pages → Build and deployment → Source : GitHub Actions**.

## Structure du projet

```text
public/                    CV, avatar et visuels des projets
src/
  components/
    about/                 section À propos
    beyond/                section « Au-delà de l'écran »
    contact/               section Contact
    datalab/               section Stack technique
    hero/                  section Accueil
    layout/                navigation
    projects/              section Projets et fiche projet détaillée
    *.jsx                  composants d'interface (Aurora, BlurText, FadeContent, ...)
  data.js                  catégories et technologies de la stack
  data/projects.js         contenu des 9 projets
  App.jsx, main.jsx        point d'entrée de l'application
  style.css                styles globaux
.github/workflows/deploy.yml
vite.config.js
```

## Contact

- E-mail : siradia167@gmail.com
- LinkedIn : https://linkedin.com/in/sira-dia
- GitHub : https://github.com/Sirad12

## Licence

MIT — voir [LICENSE](LICENSE). © 2026 Ndeye Sira Dia.
