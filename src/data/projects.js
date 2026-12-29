import python from "../assets/logos/python.svg";
import javascript from "../assets/logos/javascript.svg";
import html from "../assets/logos/html.svg";
import css from "../assets/logos/css.svg";
import pandas from "../assets/logos/pandas.svg";
import numpy from "../assets/logos/numpy.svg";
import matplotlib from "../assets/logos/matplotlib.svg";
import seaborn from "../assets/logos/seaborn.svg";
import postgresql from "../assets/logos/postgresql.svg";
import chromadb from "../assets/logos/chromadb.svg";
import streamlit from "../assets/logos/streamlit.svg";
import metabase from "../assets/logos/metabase.svg";
import airflow from "../assets/logos/airflow.svg";
import kafka from "../assets/logos/kafka.svg";
import docker from "../assets/logos/docker.svg";
import fastapi from "../assets/logos/fastapi.svg";
import dbt from "../assets/logos/dbt.svg";
import gemini from "../assets/logos/gemini.svg";
import minio from "../assets/logos/minio.svg";
import plotly from "../assets/logos/plotly.svg";
import kubernetes from "../assets/logos/kubernetes.svg";
import githubActions from "../assets/logos/github-actions.svg";

export const PROJECTS = [
  {
    id: "chatbot-rag",
    index: "01",
    name: "Chatbot RAG — Bureau des Passeports",
    shortName: "Chatbot RAG",
    category: "IA générative",
    typeLabel: "Assistant RAG",
    description:
      "Un assistant qui répond aux questions sur le passeport sénégalais à partir de 24 fiches rédigées d’après des sources officielles, dans une interface de chat React. Le modèle ne répond qu’avec le contexte retrouvé par la recherche sémantique ; sinon, il oriente vers le commissariat ou le consulat.",
    pitch: "Un assistant qui répond aux questions sur le passeport sénégalais à partir de 24 fiches rédigées d’après des sources officielles, dans une interface de chat.",
    theme: {
      accent: "#5a4bd6",
      soft: "#ece9ff",
      ink: "#3a2ea8",
      headerBg: "linear-gradient(135deg, #f6f4ff 0%, #e4deff 58%, #ffe9c7 100%)",
    },
    stack: [
      { name: "Python", logo: python },
      { name: "FastAPI", logo: fastapi },
      { name: "ChromaDB", logo: chromadb },
      { name: "Gemini", logo: gemini },
      { name: "React" },
      { name: "Docker", logo: docker },
    ],
    visual: {
      src: "projects/chatbot-rag-visual.webp",
      alt: "Illustration du Chatbot RAG : un petit robot blanc à l’écran lumineux file sur des flux de données bleus.",
      width: 880,
      height: 660,
    },
    objective:
      "Les règles du passeport sénégalais sont dispersées et souvent mal connues. Le projet visait un assistant capable de répondre uniquement à partir d’une base documentaire maîtrisée, sans inventer de démarche ni de tarif, et de le rendre utilisable par tous dans une interface de chat.",
    realization: [
      "Rédaction de 24 fiches thématiques d’après des sources officielles (Ministère de l’Intérieur et de la Sécurité publique, DGID pour SenTimbre, Direction générale de la Police nationale, Ministère des Affaires étrangères, Consulat général du Sénégal à Paris) : documents, tarifs, dépôt, rendez-vous, délais, perte ou vol, renouvellement, contacts et numéros utiles.",
      "Indexation des fiches dans une collection ChromaDB persistante (passeport_senegal) avec les embeddings Gemini (gemini-embedding-001).",
      "API FastAPI POST /chat : reformulation de la question avec les 3 derniers échanges, recherche des 5 fiches les plus proches, filtrées par un seuil de pertinence (0,67) pour écarter les fiches hors sujet, puis génération avec gemini-3.5-flash-lite et un prompt système strict. La réponse JSON renvoie le texte et les fiches utilisées.",
      "Repli explicite : si l’information n’est pas dans le contexte, l’assistant le dit et oriente vers le commissariat de police ou le consulat.",
      "Interface de chat React : écran d’accueil avec mascotte et suggestions cliquables, historique des conversations dans le navigateur (localStorage), copie et modification des messages, régénération des réponses, dictée vocale (Web Speech API sur Chrome et Edge), thème clair ou sombre, animations respectant prefers-reduced-motion.",
      "Dockerfile multi-étapes (frontend compilé servi par FastAPI), puis mise en ligne : API sur Render et interface sur GitHub Pages.",
    ],
    results: [
      "24 fiches couvrant les démarches, de la définition du passeport au renouvellement, en passant par les tarifs, la perte ou le vol et les contacts utiles.",
      "Réponses ancrées dans la base : par exemple 20 000 FCFA pour un passeport ordinaire, 10 000 FCFA pour un étudiant, environ 61 € et 30,50 € pour la diaspora en zone euro.",
      "Une interface de chat en ligne : l’assistant répond à partir des fiches (documents à fournir, tarifs, rendez-vous, contacts) et signale quand l’information n’est pas dans la base.",
    ],
    limits: [
      "La fiabilité dépend de la fraîcheur des 24 fiches ; les réponses ne remplacent pas une vérification auprès des autorités.",
      "Les sources retournées par l’API (les fiches utilisées pour répondre) ne sont pas affichées dans la conversation.",
      "La dictée vocale dépend du navigateur (Web Speech API) : disponible sur Chrome et Edge, le bouton micro est masqué ailleurs.",
    ],
    dataNote: "Base de 24 fiches rédigées d’après des sources officielles (Ministère de l’Intérieur, DGID, Police nationale, MAE, Consulat du Sénégal à Paris).",
    figures: [
      {
        src: "projects/chatbot-rag-welcome.webp",
        alt: "Capture de l’écran d’accueil de Passeport Assistant : la mascotte robot, le titre « Bonjour ! Comment puis-je vous aider ? » et quatre suggestions de questions (documents à fournir, renouveler, mineur, lieu de demande).",
        caption: "Écran d’accueil de l’interface",
        width: 1440,
        height: 900,
      },
      {
        src: "projects/chatbot-rag-conversation.webp",
        alt: "Capture d’une conversation dans Passeport Assistant : la question « Quels documents faut-il fournir pour obtenir un passeport ? » et la réponse listant les documents pour un majeur et pour un mineur.",
        caption: "Exemple de réponse — documents à fournir",
        width: 1440,
        height: 900,
      },
    ],
    links: {
      github: "https://github.com/Sirad12/Interface_ChatBot",
      demo: "https://sirad12.github.io/Interface_ChatBot/",
      note: "Démo en ligne : l’interface est servie par GitHub Pages et l’API FastAPI par Render (Docker). En local, l’ensemble se lance avec Docker et une clé Google AI Studio (GOOGLE_API_KEY).",
    },
  },
  {
    id: "retail-sales",
    index: "02",
    name: "Retail Sales Data Cleaning",
    shortName: "Retail Sales",
    category: "Data Analysis",
    typeLabel: "Nettoyage & analyse",
    description:
      "Un projet de nettoyage et d’exploration d’un jeu de ventes retail de 12 575 transactions, du traitement des valeurs manquantes jusqu’aux visualisations. Le jeu nettoyé est exporté, puis analysé : chiffre d’affaires, panier moyen, catégories et canaux de vente.",
    pitch: "Nettoyer un jeu de ventes retail incomplet, justifier chaque imputation et en tirer les premiers enseignements.",
    theme: {
      accent: "#c24a24",
      soft: "#ffe6da",
      ink: "#8a3618",
      headerBg: "linear-gradient(135deg, #fff4ec 0%, #ffd9c0 58%, #ffe9bb 100%)",
    },
    stack: [
      { name: "Python", logo: python },
      { name: "pandas", logo: pandas },
      { name: "NumPy", logo: numpy },
      { name: "Matplotlib", logo: matplotlib },
      { name: "Seaborn", logo: seaborn },
      { name: "Jupyter Notebook" },
    ],
    visual: {
      src: "projects/retail-sales-visual.webp",
      alt: "Illustration : un caddie rempli de sacs de courses, un balai qui nettoie des blocs de données et un graphique de ventes en hausse.",
      width: 1536,
      height: 1024,
    },
    objective:
      "Un jeu de ventes retail arrive avec des valeurs manquantes et des incohérences. L’objectif était de le rendre exploitable — sans perdre plus de lignes que nécessaire — puis d’en tirer une première lecture business.",
    realization: [
      "Audit des 12 575 lignes et 11 colonnes (janvier 2022 – janvier 2025) : valeurs manquantes sur le prix unitaire (609), l’article (604), la quantité et le total dépensé (604), ainsi que la remise appliquée (4 199).",
      "Reconstitution du prix unitaire à 100 % (total dépensé ÷ quantité), puis de l’article à 100 % via un mapping catégorie + prix.",
      "Imputation de la quantité et du total dépensé par la médiane ; remise appliquée remplacée par la valeur « Unknown ».",
      "Export du jeu nettoyé (clean_data/clean_retail_store.csv) et analyse dans un notebook : ventes mensuelles, corrélations, boîtes à moustaches.",
    ],
    results: [
      "Chiffre d’affaires total de 1 617 605 pour un panier moyen de 128,64.",
      "Butchers est la catégorie la plus rentable (215 930) ; le canal Online pèse 51,7 % du chiffre d’affaires ; le client CUST_24 arrive en tête (71 056).",
      "Aucun impact significatif des remises détecté sur les ventes.",
    ],
    limits: [
      "Les données sont un jeu externe Kaggle (« Retail Store Sales: Dirty for Data Cleaning », licence CC BY-SA 4.0).",
      "L’imputation par la médiane reste une approximation.",
      "Le tableau de bord Power BI et la segmentation RFM envisagés ne sont pas réalisés.",
    ],
    dataNote: "Jeu Kaggle externe : 12 575 transactions, 11 colonnes, janvier 2022 – janvier 2025.",
    figures: [
      {
        src: "projects/retail-correlation.png",
        alt: "Matrice de corrélation entre prix unitaire, quantité et total dépensé ; la corrélation quantité / total dépensé est de 0,71.",
        caption: "Matrice de corrélation",
        width: 757,
        height: 528,
      },
      {
        src: "projects/retail-boxplots.png",
        alt: "Quatre boîtes à moustaches : total dépensé par catégorie, quantité par prix unitaire, quantité par catégorie et remise appliquée.",
        caption: "Boîtes à moustaches",
        width: 989,
        height: 790,
      },
    ],
    links: {
      github: "https://github.com/Sirad12/retail-sales-data-cleaning",
      demo: null,
      note: "Pas de démo en ligne : le nettoyage et l’analyse s’exécutent dans le notebook Jupyter du dépôt.",
    },
  },
  {
    id: "senalert",
    index: "03",
    name: "SenAlert — signalement citoyen & CI/CD",
    shortName: "SenAlert",
    category: "DevOps / CI-CD",
    typeLabel: "Projet de groupe · Kubernetes",
    description:
      "SenAlert est une plateforme citoyenne de signalement des problèmes d’assainissement, réalisée en groupe pour l’examen DevOps (L3 Big Data, DIT). Le frontend Angular, l’API FastAPI et le déploiement Kubernetes sont répartis dans trois dépôts de l’organisation senalert-devops, travaillés sur des branches dédiées : saliou/frontend, backend/secrets-reels-et-ci et sira/manifestes-et-pipeline-cd.",
    pitch: "Signaler les caniveaux bouchés, du formulaire Angular au cluster Kubernetes, avec une chaîne CI/CD complète.",
    theme: {
      accent: "#059669",
      soft: "#dcfce7",
      ink: "#0f4c3a",
      headerBg: "linear-gradient(135deg, #f0fdf4 0%, #d0f5e3 58%, #fff2c9 100%)",
    },
    stack: [
      { name: "Python", logo: python },
      { name: "FastAPI", logo: fastapi },
      { name: "PostgreSQL", logo: postgresql },
      { name: "Angular" },
      { name: "Nginx" },
      { name: "Docker", logo: docker },
      { name: "Kubernetes", logo: kubernetes },
      { name: "GitHub Actions", logo: githubActions },
    ],
    visual: {
      src: "projects/senalert-cicd.webp",
      alt: "Schéma de la chaîne CI/CD de SenAlert : workflows backend-ci et frontend-ci, publication sur Docker Hub, déclenchement de deployment-cd, rolling update sur Kubernetes.",
      width: 1280,
      height: 720,
    },
    objective:
      "Comment livrer une plateforme citoyenne de signalement de bout en bout ? Réalisée en groupe, SenAlert devait couvrir tout le cycle — tests, image Docker, publication, déploiement sur Kubernetes et vérifications — depuis trois dépôts séparés (API, interface, déploiement), sans jamais écrire de mot de passe dans le code.",
    realization: [
      "Organisation de l’équipe dans l’organisation GitHub senalert-devops : quatre dépôts publics — backend-ci (API FastAPI), frontend-ci (Angular 22 + Nginx), deployment-cd (manifestes Kubernetes et pipeline CD) et .github (README de présentation) — avec une branche par partie du travail.",
      "backend-ci (branche backend/secrets-reels-et-ci) : API FastAPI + SQLAlchemy sur PostgreSQL — signalements avec photo et position GPS, code de suivi du type SIG-000123, statuts Signalé → Vérifié → En traitement → Résolu, jeton administrateur signé HMAC-SHA256. Workflow CI : pytest, image Docker testée sur /health, publication Docker Hub (latest + SHA) sur main.",
      "frontend-ci (branche saliou/frontend) : application Angular (accueil, carte OpenStreetMap avec Leaflet, formulaire photo + GPS, suivi par code, espace agent). Workflow CI : ng test (Vitest), build docker, image Nginx publiée sur Docker Hub, puis déclenchement du déploiement.",
      "deployment-cd (branche sira/manifestes-et-pipeline-cd) : neuf manifestes Kubernetes — namespace senalert, ConfigMap, PVC de 1 Gi, Deployments PostgreSQL 17, backend et frontend, trois Services — et workflow CD en PowerShell sur runner auto-hébergé : kubectl apply, Secret créé depuis les secrets GitHub, rolling update, rollout status puis vérification de /api/health directement et via nginx.",
      "README de deployment-cd : déclencheurs, secrets et variables d’organisation, mise en route du runner, accès par port-forward en mode kind, vérifications de rolling update sans coupure et de persistance des données.",
    ],
    results: [
      "Un push sur main de backend-ci ou frontend-ci enchaîne tests, image Docker (tag latest + SHA), puis déclenche deployment-cd par repository_dispatch (backend-updated ou frontend-updated).",
      "Le pipeline CD redéploie uniquement le service concerné (un seul déploiement à la fois), attend rollout status avec un délai de 180 s et vérifie /api/health dans le backend puis à travers nginx.",
      "Rolling update sans coupure : maxUnavailable: 0 sur backend et frontend, sondes sur /api/health et /, frontend à 2 réplicas ; PostgreSQL 17 conserve ses données sur le PVC senalert-data (1 Gi, stratégie Recreate).",
      "Aucun identifiant dans le dépôt : le Secret senalert-secret est créé à chaque déploiement à partir des secrets GitHub, et l’API refuse de démarrer si DATABASE_URL, ADMIN_USER, ADMIN_PASSWORD ou CORS_ORIGINS manque.",
    ],
    limits: [
      "Pas de démo en ligne : le cluster tourne en local (Docker Desktop en mode kind ou Minikube) ; en mode kind le NodePort 30080 n’est pas exposé à Windows et l’accès passe par kubectl port-forward.",
      "Le runner auto-hébergé est une session Windows lancée avec run.cmd : la machine doit rester allumée pendant les déploiements, sinon le job reste en attente.",
      "Le backend est déployé avec 1 réplica : le manifeste prévoit de passer à 2 une fois le jeton administrateur stable ; seul le frontend est à 2 réplicas.",
      "Pas de migration de schéma : le remplacement des colonnes x/y par latitude/longitude impose de recréer une base créée avec l’ancienne version.",
      "Le jeton CD_TRIGGER_TOKEN (portée repo) expire au bout de 30 jours : il faut le renouveler dans les secrets de l’organisation.",
    ],
    dataNote: "Projet de groupe (examen DevOps, L3 Big Data, DIT) — 4 dépôts publics dans l’organisation senalert-devops.",
    figures: [
      {
        src: "projects/senalert-architecture.webp",
        alt: "Schéma de l’architecture SenAlert sur Kubernetes : navigateur, frontend Angular + Nginx (2 réplicas, NodePort 30080), backend FastAPI (1 réplica), PostgreSQL 17 sur un volume persistant de 1 Gi, ConfigMap et Secret dans le namespace senalert.",
        caption: "Architecture Kubernetes — d’après les manifestes du dépôt deployment-cd",
        width: 1280,
        height: 600,
      },
    ],
    links: {
      github: "https://github.com/senalert-devops",
      demo: null,
      note: "Pas de démo en ligne : le cluster Kubernetes tourne en local (Docker Desktop en mode kind ou Minikube), accès par NodePort 30080 ou kubectl port-forward. Le dépôt de déploiement (manifestes + pipeline CD) est senalert-devops/deployment-cd.",
    },
  },
  {
    id: "mobile-money",
    index: "04",
    name: "Mobile Money Data Pipeline",
    shortName: "Mobile Money",
    category: "Data Engineering",
    typeLabel: "Pipeline ELT",
    description:
      "Un pipeline ELT complet qui génère des transactions Mobile Money simulées, les charge dans PostgreSQL, les transforme avec dbt et expose trois analyses dans Metabase. L’ensemble démarre avec Docker Compose et s’orchestre avec Airflow.",
    pitch: "Un pipeline ELT sur des transactions Mobile Money simulées, d’Airflow à Metabase.",
    theme: {
      accent: "#5435c8",
      soft: "#ece5ff",
      ink: "#33208f",
      headerBg: "linear-gradient(135deg, #f3eeff 0%, #e2d7ff 55%, #d3f5eb 100%)",
    },
    stack: [
      { name: "Airflow", logo: airflow },
      { name: "PostgreSQL", logo: postgresql },
      { name: "dbt", logo: dbt },
      { name: "Metabase", logo: metabase },
      { name: "Docker", logo: docker },
    ],
    visual: {
      src: "projects/mobile-money-visual.webp",
      alt: "Illustration : le logo Orange Money et Tux, le manchot de Linux, sur fond bleu cyan.",
      width: 800,
      height: 465,
    },
    objective:
      "Comment suivre l’activité d’un portefeuille Mobile Money de bout en bout ? Le projet visait une chaîne ELT complète — génération, chargement, transformation et restitution — sur des transactions d’Orange Money et de Wave.",
    realization: [
      "DAG Airflow quotidien (sans rattrapage, une reprise après 5 minutes) qui génère les transactions et les charge dans la table PostgreSQL raw.transactions.",
      "Transformations dbt en deux modèles : stg_transactions (nettoyage) et fct_transactions_quotidiennes (agrégats par jour), accompagnés de tests d’unicité, de non-nullité et de valeurs acceptées.",
      "Tableau de bord Metabase en trois analyses : tendances temporelles, répartition par type de transaction, comparaison Orange Money / Wave.",
      "Environnement complet lancé avec Docker Compose (PostgreSQL, Airflow, Metabase).",
    ],
    results: [
      "46 228 transactions générées, réparties à parts égales entre Orange Money et Wave (50 / 50).",
      "Environ 4 % d’échecs ; 35 % de transferts, 25 % de paiements marchands, 15 % de dépôts, 15 % de retraits et 10 % de recharges.",
      "Pics d’activité en fin de mois (+40 %), le vendredi (+20 %) et vers 14 h.",
    ],
    limits: [
      "Les transactions sont simulées faute d’API publique : les tendances reflètent le générateur, pas le marché réel.",
      "Airflow ne déclenche pas dbt : la transformation puis le rafraîchissement de Metabase restent des étapes manuelles.",
      "L’initialisation de PostgreSQL ne s’exécute qu’au premier démarrage d’un volume vide ; supprimer ce volume efface les données.",
    ],
    dataNote: "Données simulées : 46 228 transactions générées par le pipeline (Orange Money, Wave).",
    figures: [
      {
        src: "projects/mobile-money-dashboard-2.png",
        alt: "Donut Metabase « Comparaison Orange Money vs Wave » : 50 % / 50 % pour 46 228 transactions.",
        caption: "Comparaison Orange Money / Wave (Metabase)",
        width: 1854,
        height: 642,
      },
    ],
    links: {
      github: "https://github.com/Sirad12/mobile_money_pipeline",
      demo: null,
      note: "Pas de démo en ligne : le pipeline se lance en local avec Docker Compose (PostgreSQL, Airflow, Metabase).",
    },
  },
  {
    id: "xaalis",
    index: "05",
    name: "Xaalis — estimation de prix et d’état",
    shortName: "Xaalis",
    category: "Machine Learning",
    typeLabel: "Application web",
    description:
      "Une application web qui estime l’état d’un téléphone ou d’une voiture à partir d’une annonce, et le prix de revente d’un véhicule ou d’une course de taxi. Quatre forêts aléatoires sont embarquées dans le navigateur pour donner des probabilités par classe ou un intervalle de prédiction.",
    pitch: "Estimer l’état d’un téléphone ou d’une voiture et prédire un prix à partir d’une annonce.",
    theme: {
      accent: "#b06a00",
      soft: "#ffefc7",
      ink: "#7a4a00",
      headerBg: "linear-gradient(135deg, #fffaf0 0%, #ffe7b0 58%, #ffe0d0 100%)",
    },
    stack: [
      { name: "JavaScript", logo: javascript },
      { name: "HTML", logo: html },
      { name: "CSS", logo: css },
    ],
    visual: {
      src: "projects/xaalis-app.png",
      alt: "Interface de Xaalis : estimation de l’état d’un téléphone (iPhone, Guediawaye, 580 000 FCFA) affichée sur une étiquette « Neuf » à 51 % avec les probabilités par état.",
      width: 1280,
      height: 860,
    },
    objective:
      "Combien vaut un téléphone ou une voiture, et dans quel état est-il ? Le projet transforme des annonces en estimations concrètes : classer l’état d’un bien à partir de quelques caractéristiques et prédire un prix de référence.",
    realization: [
      "Entraînement de quatre forêts aléatoires : classification de l’état d’un téléphone et d’une voiture de Dakar, régression du prix de revente et du prix d’une course de taxi.",
      "Export des arbres vers l’application JavaScript : les probabilités par classe et l’intervalle de prédiction (10e–90e centile) sont calculés dans le navigateur.",
      "Formulaire d’estimation en une saisie (marque, quartier, prix, écran, RAM, stockage pour un téléphone) avec une jauge de probabilité par état.",
      "Mode CSV pour traiter plusieurs annonces d’un coup, avec export du fichier de prédictions.",
      "Réglage des hyperparamètres modèle par modèle : 70 arbres et profondeur 11 pour les téléphones, profondeurs de 9 à 14 pour les autres forêts.",
    ],
    results: [
      "Téléphones : 3 253 annonces, 2 602 pour l’entraînement et 326 en validation, 88,96 % d’accuracy (70 arbres, profondeur 11).",
      "Voitures de Dakar : 5 507 annonces, 81,57 % d’accuracy (profondeur 9).",
      "Revente de voitures : R² de 0,877, MAE de 0,965 et RMSE de 1,284 (profondeur 14).",
      "Courses de taxi : R² de 0,904, MAE de 5,21 $ et RMSE de 7,13 (profondeur 13).",
    ],
    limits: [
      "Le dépôt ne contient que l’application, sans notebook d’entraînement ni README : les modèles sont figés et les jeux de données ne sont pas reproductibles depuis le dépôt.",
      "Le prix de revente est exprimé dans l’unité du jeu de données, non documentée.",
      "Les probabilités par classe restent indicatives : elles reflètent les états présents dans les annonces d’entraînement.",
    ],
    dataNote: "4 jeux de données (annonces téléphones, voitures de Dakar, revente, courses de taxi).",
    figures: [],
    links: {
      github: "https://github.com/Sirad12/Xaalis",
      demo: "https://sirad12.github.io/Xaalis/",
      note: null,
    },
  },
  {
    id: "senegal-weather",
    index: "06",
    name: "Sénégal Weather Intelligence",
    shortName: "Weather Intelligence",
    category: "Data Engineering",
    typeLabel: "Pipeline streaming",
    description:
      "Un pipeline de streaming qui collecte la météo des 14 régions du Sénégal auprès de deux sources, la fait transiter par Kafka et la stocke en Parquet dans MinIO. Un dashboard Streamlit restitue carte, courbes, alertes et export des observations.",
    pitch: "Collecter la météo des 14 régions du Sénégal en continu, la stocker et l’afficher dans un dashboard.",
    theme: {
      accent: "#0d7a9c",
      soft: "#d9f2fa",
      ink: "#0a5772",
      headerBg: "linear-gradient(135deg, #f2fbff 0%, #d2effb 58%, #fff1cc 100%)",
    },
    stack: [
      { name: "Python", logo: python },
      { name: "Apache Kafka", logo: kafka },
      { name: "MinIO", logo: minio },
      { name: "Streamlit", logo: streamlit },
      { name: "Plotly", logo: plotly },
      { name: "pandas", logo: pandas },
      { name: "Docker", logo: docker },
      { name: "JupyterLab" },
    ],
    visual: {
      src: "projects/senegal-weather-map.webp",
      alt: "Carte du Sénégal : les 14 régions administratives en couleurs — Dakar, Thiès, Diourbel, Fatick, Kaolack, Kaffrine, Louga, Saint-Louis, Matam, Tambacounda, Kédougou, Kolda, Sédhiou et Ziguinchor.",
      width: 790,
      height: 527,
    },
    objective:
      "Comment suivre la météo des 14 régions du Sénégal en continu ? Le projet visait une chaîne de streaming complète — collecte, transit par Kafka, stockage en Parquet, visualisation et alertes — pour dépasser le simple script de scraping.",
    realization: [
      "Collecte toutes les 60 secondes sur les 14 régions administratives : Open-Meteo en source principale, OpenWeatherMap en secondaire si une clé OWM_API_KEY est fournie.",
      "Transit par le topic Kafka senegal-meteo (3 partitions) sur un cluster de 3 brokers Confluent (cp-kafka 7.6.0 + Zookeeper), avec une pause de 1,5 s entre régions.",
      "Validation à l’écriture : température de −5 à 55 °C, humidité de 0 à 100 %, pression de 900 à 1 100 hPa, vent de 0 à 200, température obligatoire ; stockage en Parquet dans deux buckets MinIO (raw-data, processed-data).",
      "Dashboard Streamlit : filtres par région et par source, carte, évolution, barres, rose des vents, heatmap, alertes à 38 °C, 85 % d’humidité et 50 km/h, export CSV.",
      "Notebook d’analyse dans un conteneur JupyterLab (scipy-notebook Python 3.11) pour l’exploration et l’export analytique.",
    ],
    results: [
      "687 observations collectées le 14 mai 2026, couvrant les 14 régions et les 2 sources.",
      "À Dakar, température et humidité évoluent en sens inverse : la droite de régression affiche une pente de −0,89.",
      "Trois seuils d’alerte actifs : 38 °C, 85 % d’humidité, 50 km/h.",
    ],
    limits: [
      "La collecte réelle présente dans le dépôt couvre une seule plage horaire (14 mai 2026) : pas d’analyse saisonnière possible.",
      "Sans cluster Kafka, le dashboard bascule en « Mode démo (Kafka absent) » et génère des points aléatoires.",
      "Pas de démo en ligne : le pipeline et le dashboard se lancent avec Docker Compose.",
    ],
    dataNote: "Données réelles Open-Meteo et OpenWeatherMap : 687 observations, 14 régions, 2 sources (14 mai 2026).",
    figures: [
      {
        src: "projects/senegal-weather-correlation.png",
        alt: "Nuage de points température / humidité à Dakar avec la droite de régression y = −0,89x + 99,2.",
        caption: "Corrélation température / humidité — Dakar",
        width: 678,
        height: 484,
      },
    ],
    links: {
      github: "https://github.com/Sirad12/senegal-weather-intelligence",
      demo: null,
      note: "Pas de démo en ligne : le pipeline et le dashboard se lancent en local avec Docker Compose.",
    },
  },
  {
    id: "detection-intrusion",
    index: "07",
    name: "Système de détection d’intrusions",
    shortName: "Détection d’intrusions",
    category: "Cybersécurité",
    typeLabel: "Détection temps réel",
    description:
      "Un portail de connexion simulé envoie chaque tentative dans un topic Kafka (Redpanda), et un second Streamlit analyse le flux pour repérer les attaques par force brute. Les alertes reposent sur une fenêtre glissante de 30 secondes avec un seuil de 5 tentatives.",
    pitch: "Repérer les attaques par force brute grâce à une fenêtre glissante et un seuil d’alertes.",
    theme: {
      accent: "#c0333d",
      soft: "#ffe1e1",
      ink: "#861f27",
      headerBg: "linear-gradient(135deg, #f0ebff 0%, #e2d8ff 55%, #ffdada 100%)",
    },
    stack: [
      { name: "Python", logo: python },
      { name: "Apache Kafka (Redpanda)", logo: kafka },
      { name: "Streamlit", logo: streamlit },
      { name: "pandas", logo: pandas },
      { name: "kafka-python" },
      { name: "Docker Compose", logo: docker },
    ],
    visual: {
      src: "projects/detection-intrusion-visual.webp",
      alt: "Illustration de la détection d’intrusions : un bouclier équipé d’un cadenas protège contre des personnages masqués.",
      width: 1024,
      height: 683,
    },
    objective:
      "Comment repérer une attaque par force brute pendant qu’elle se produit ? Le projet visait une chaîne de détection en continu, de la tentative de connexion simulée jusqu’à l’alerte affichée sur un tableau de bord.",
    realization: [
      "Portail de connexion Streamlit qui hache les mots de passe en SHA-256 avant l’envoi, avec une IP simulée et un mode « attaque force brute » de 10 à 100 tentatives.",
      "Envoi des événements dans le topic ids-connexions d’un cluster Redpanda à trois brokers, avec Redpanda Console et kcat disponibles dans compose.yml.",
      "Consommation du flux avec kafka-python (groupe ids-streamlit-group) par lots de 200 événements maximum à chaque rafraîchissement.",
      "Détection par fenêtre glissante de 30 secondes et seuil de 5 tentatives, d’abord par e-mail puis par IP, avec deux alertes : « FORCE BRUTE » et « FORCE BRUTE (IP) ».",
      "Tableau de bord avec quatre compteurs (total reçus, connexions normales, force brute, alertes), les 10 dernières alertes et les 50 derniers événements.",
    ],
    results: [
      "Détection à deux niveaux — par e-mail puis par adresse IP — sur une fenêtre glissante de 30 secondes et un seuil de 5 tentatives.",
      "Dashboard avec quatre compteurs, les 10 dernières alertes et les 50 derniers événements pour l’analyse.",
      "Scénario de test fourni par défaut : admin@gov.sn depuis l’adresse 41.82.1.12.",
    ],
    limits: [
      "Le trafic est simulé : aucune capture réseau réelle n’est branchée.",
      "La détection repose sur un seuil simple, sans modèle de machine learning.",
      "Les événements sont analysés par lots, sur clic de « Rafraîchir » : c’est du quasi temps réel.",
    ],
    dataNote: "Événements de connexion simulés par le portail Streamlit (mot de passe haché en SHA-256, IP simulée).",
    figures: [],
    links: {
      github: "https://github.com/Sirad12/detection-intrusion-temps-reel",
      demo: null,
      note: "Pas de démo en ligne : le système se lance en local avec Docker Compose (Redpanda ×3, portail, consommateur).",
    },
  },
  {
    id: "groupes",
    index: "08",
    name: "Groupes — classification non supervisée",
    shortName: "Groupes",
    category: "Machine Learning",
    typeLabel: "Application web",
    description:
      "Une application web qui classe automatiquement un individu dans le groupe auquel il ressemble le plus, sans étiquette de départ. Quatre jeux de données sont couverts — graines de blé, clients télécom, patients cardiaques, clients grossistes — avec une carte ACP et un score de proximité pour chaque prédiction.",
    pitch: "Classer un individu dans le groupe auquel il ressemble le plus, sans étiquette de départ.",
    theme: {
      accent: "#0f8a72",
      soft: "#dcf5ee",
      ink: "#0c5d4e",
      headerBg: "linear-gradient(135deg, #f1fbf8 0%, #d4f2ea 58%, #fff2c9 100%)",
    },
    stack: [
      { name: "JavaScript", logo: javascript },
      { name: "HTML", logo: html },
      { name: "CSS", logo: css },
    ],
    visual: {
      src: "projects/groupes-app.png",
      alt: "Interface de l’application Groupes : saisie des mesures d’une graine de blé, groupe estimé « petite graine » et carte ACP.",
      width: 1280,
      height: 860,
    },
    objective:
      "Comment ranger des individus en groupes homogènes sans connaître leur étiquette ? Le projet rend la classification non supervisée concrète : un modèle entraîné dans un notebook devait pouvoir classer un nouvel individu depuis une interface simple.",
    realization: [
      "Entraînement de deux méthodes : CAH (liaison average) pour les graines de blé et les clients télécom, K-means pour les patients cardiaques et les clients grossistes.",
      "Export des modèles du notebook vers l’application JavaScript (centres, échelles, points ACP) : la prédiction se calcule dans le navigateur, sans serveur.",
      "Affectation d’un nouvel individu au centre le plus proche (distance euclidienne), avec la distance à chaque groupe et une alerte si une valeur sort des plages observées.",
      "Ajout d’un mode CSV pour scorer plusieurs lignes d’un coup : aperçu limité à 300 lignes, export du fichier avec le groupe prédit, la distance au centre et les lignes en erreur.",
    ],
    results: [
      "Graines de blé : 199 lignes, 2 groupes (132 / 67), silhouette de 0,506, 93,47 % d’accord avec le modèle du notebook.",
      "Clients télécom : 3 150 lignes, 2 groupes (2 992 / 158), silhouette de 0,885, 99,97 % d’accord.",
      "Patients cardiaques : 299 lignes, 3 groupes (185 / 93 / 21), 100 % d’accord.",
      "Clients grossistes : 440 lignes, 3 groupes (199 / 177 / 64), silhouette de 0,437, 100 % d’accord.",
    ],
    limits: [
      "Le dépôt ne contient que l’application, sans notebook d’entraînement ni jeux de données : les modèles embarqués sont figés.",
      "La silhouette des patients cardiaques (0,186) montre des groupes peu séparés.",
      "L’affectation au centre le plus proche est une règle de rattachement, pas un modèle supervisé ; pour les patients, la fiche rappelle qu’il ne s’agit pas d’un avis médical.",
    ],
    dataNote: "4 jeux de données (graines de blé, télécom, patients, grossistes).",
    figures: [],
    links: {
      github: "https://github.com/Sirad12/Groupes",
      demo: "https://sirad12.github.io/Groupes/",
      note: null,
    },
  },
  {
    id: "coinafrique",
    index: "09",
    name: "CoinAfrique — scraping et analyse des annonces",
    shortName: "CoinAfrique",
    category: "Web Scraping",
    typeLabel: "Collecte & dashboard",
    description:
      "Une application Streamlit qui collecte des annonces d’articles sur sn.coinafrique.com, les nettoie et les analyse dans un dashboard. Le scraping cible quatre catégories de vêtements et chaussures, et le dashboard résume les prix, les villes et leur répartition.",
    pitch: "Collecter les annonces CoinAfrique, les nettoyer et les explorer dans un dashboard interactif.",
    theme: {
      accent: "#1f4fa8",
      soft: "#e0eaff",
      ink: "#183a80",
      headerBg: "linear-gradient(135deg, #f4f8ff 0%, #dbe7ff 58%, #ffe3ee 100%)",
    },
    stack: [
      { name: "Python", logo: python },
      { name: "Streamlit", logo: streamlit },
      { name: "pandas", logo: pandas },
      { name: "Plotly", logo: plotly },
      { name: "requests" },
      { name: "BeautifulSoup" },
    ],
    visual: {
      src: "projects/coinafrique-dashboard.png",
      alt: "Dashboard Streamlit de CoinAfrique : aperçu des annonces, prix moyen de 14 444 FCFA, 822 annonces, 38 villes uniques et début de la distribution des prix.",
      width: 1240,
      height: 900,
    },
    objective:
      "Combien coûtent les vêtements et chaussures d’occasion à Dakar, et où sont concentrées les annonces ? Le projet voulait collecter un échantillon réel d’annonces sur CoinAfrique, le nettoyer et le rendre lisible dans un dashboard.",
    realization: [
      "Scraping de quatre catégories de sn.coinafrique.com (vêtements et chaussures homme et enfant) sur 1 à 10 pages, 3 par défaut, avec requests et BeautifulSoup.",
      "Extraction du titre, du prix, de l’adresse et de l’image de chaque annonce, puis sauvegarde dans data/coinafrique.csv.",
      "Nettoyage des prix : suppression de « CFA » et des espaces, conversion en numérique, filtre des montants inférieurs à 1 000 000 FCFA et suppression des lignes incomplètes.",
      "Dashboard en trois graphiques Plotly (distribution des prix, annonces par ville, prix moyen par ville) avec export coinafrique_nettoye.csv.",
      "Vue « Évaluation » avec deux formulaires de retour (KoboToolbox et Google Forms).",
    ],
    results: [
      "971 annonces collectées, dont 55 lignes incomplètes ; 822 annonces exploitables après nettoyage.",
      "Prix moyen de 14 444 FCFA sur 38 adresses uniques.",
      "Dakar et ses quartiers concentrent la majorité des annonces.",
    ],
    limits: [
      "Le scraper dépend du HTML du site : une refonte du site peut le casser, et les données sont un instantané.",
      "Le nettoyage écarte les prix supérieurs ou égaux à 1 000 000 FCFA, ce qui exclut une partie des annonces.",
      "Le CSV versionné dans le dépôt est un instantané de 971 lignes ; la collecte se refait avec la vue « Scraping ».",
    ],
    dataNote: "Annonces publiques de sn.coinafrique.com : 971 lignes dans le dépôt, 822 après nettoyage.",
    figures: [
      {
        src: "projects/coinafrique-prix.png",
        alt: "Histogramme Plotly de la distribution des prix des annonces nettoyées.",
        caption: "Distribution des prix (Plotly)",
        width: 1240,
        height: 900,
      },
    ],
    links: {
      github: "https://github.com/Sirad12/coinafrique",
      demo: "https://coinafrique.streamlit.app/",
      note: "Démonstration en ligne disponible sur Streamlit Community Cloud.",
    },
  },
];

export const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`;

export const DOMAINS = ["Machine Learning", "Data Engineering", "IA générative", "Cybersécurité", "Data Analysis", "Web Scraping", "DevOps / CI-CD"];
