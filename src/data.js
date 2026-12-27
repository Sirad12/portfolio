import python from "./assets/logos/python.svg";
import r from "./assets/logos/r.svg";
import javascript from "./assets/logos/javascript.svg";
import html from "./assets/logos/html.svg";
import css from "./assets/logos/css.svg";
import sql from "./assets/logos/sql.svg";
import pandas from "./assets/logos/pandas.svg";
import numpy from "./assets/logos/numpy.svg";
import scikitLearn from "./assets/logos/scikit-learn.svg";
import matplotlib from "./assets/logos/matplotlib.svg";
import seaborn from "./assets/logos/seaborn.svg";
import postgresql from "./assets/logos/postgresql.svg";
import mysql from "./assets/logos/mysql.svg";
import mongodb from "./assets/logos/mongodb.svg";
import chromadb from "./assets/logos/chromadb.svg";
import streamlit from "./assets/logos/streamlit.svg";
import metabase from "./assets/logos/metabase.svg";
import tableau from "./assets/logos/tableau.svg";
import airflow from "./assets/logos/airflow.svg";
import kafka from "./assets/logos/kafka.svg";
import docker from "./assets/logos/docker.svg";
import kubernetes from "./assets/logos/kubernetes.svg";
import fastapi from "./assets/logos/fastapi.svg";
import flask from "./assets/logos/flask.svg";
import dbt from "./assets/logos/dbt.svg";
import git from "./assets/logos/git.svg";
import githubActions from "./assets/logos/github-actions.svg";
import webScraper from "./assets/logos/web-scraper.svg";

export const STACK_CATEGORIES = [
  {
    id: "programmation",
    title: "Programmation",
    tools: [
      { name: "Python", logo: python },
      { name: "R", logo: r },
      { name: "JavaScript", logo: javascript },
      { name: "HTML", logo: html },
      { name: "CSS", logo: css },
      { name: "SQL", logo: sql },
    ],
  },
  {
    id: "data-science",
    title: "Data Science & Machine Learning",
    tools: [
      { name: "Pandas", logo: pandas },
      { name: "NumPy", logo: numpy },
      { name: "Scikit-learn", logo: scikitLearn },
      { name: "Matplotlib", logo: matplotlib },
      { name: "Seaborn", logo: seaborn },
    ],
  },
  {
    id: "bases-de-donnees",
    title: "Bases de données",
    tools: [
      { name: "PostgreSQL", logo: postgresql },
      { name: "MySQL", logo: mysql },
      { name: "MongoDB", logo: mongodb },
      { name: "ChromaDB", logo: chromadb },
    ],
  },
  {
    id: "data-visualization",
    title: "Data Visualization",
    tools: [
      { name: "Streamlit", logo: streamlit },
      { name: "Metabase", logo: metabase },
      { name: "Tableau Public", logo: tableau },
    ],
  },
  {
    id: "data-engineering",
    title: "Data Engineering & Deployment",
    tools: [
      { name: "Airflow", logo: airflow },
      { name: "Kafka", logo: kafka },
      { name: "Docker", logo: docker },
      { name: "Kubernetes", logo: kubernetes },
      { name: "FastAPI", logo: fastapi },
      { name: "Flask", logo: flask },
      { name: "dbt", logo: dbt },
      { name: "Git", logo: git },
      { name: "GitHub Actions", logo: githubActions },
      { name: "Web Scraper", logo: webScraper },
    ],
  },
];
