import type { Article, Credential, T, Testimonial, Text } from './types'

export const profile = {
  name: 'Rayen Sahraoui',
  job: 'Data & AI Engineer',
  email: 'sahraouirayen10@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rayen-sahraoui/',
  github: 'https://github.com/RayenSahraoui',
  promise: {
    fr: "Je transforme des données complexes en décisions claires, de l'analyse jusqu'à l'IA en production.",
    en: 'I turn complex data into clear decisions, from analysis all the way to AI in production.',
  } satisfies T,
  availability: {
    fr: "Disponible en CDI à partir d'avril 2027",
    en: 'Available for a permanent role from April 2027',
  } satisfies T,
}

/** Approved by Rayen on 23 December 2026. */
export const story: T[] = [
  {
    fr: "Une hausse de prix que personne n'a remarquée. Des réclamations traitées une par une. Un indicateur noyé dans les données de cinquante entreprises.",
    en: 'A price rise nobody noticed. Complaints handled one at a time. An indicator buried in the data of fifty companies.',
  },
  {
    fr: "Partout où je suis passé, l'information était déjà là. Il manquait juste un moyen de la voir.",
    en: 'Everywhere I have worked, the information was already there. What was missing was a way to see it.',
  },
  {
    fr: "C'est mon métier. Je ne commence pas par choisir un modèle, je commence par une question : qui doit décider, et qu'est-ce qui lui manque ? Parfois, la réponse est un simple tableau de bord. Parfois, c'est une IA qui lit des milliers de lignes à votre place.",
    en: 'That is my job. I do not start by choosing a model, I start with a question: who has to decide, and what are they missing? Sometimes the answer is a simple dashboard. Sometimes it is an AI that reads thousands of lines for you.',
  },
  {
    fr: "Aujourd'hui, je le fais dans une banque à Paris. En avril 2027, ce sera peut-être chez vous.",
    en: 'Today I do this in a bank in Paris. In April 2027, it could be at your company.',
  },
]

export const results: { value: string; label: T; org: string }[] = [
  { value: '87 %', org: 'TF Bank', label: { fr: 'des factures rapprochées de leur contrat sans intervention manuelle', en: 'of invoices matched to their contract with no manual work' } },
  { value: '−50 %', org: 'Perf Analysis Consulting', label: { fr: 'de temps de traitement des analyses financières', en: 'processing time for financial analyses' } },
  { value: '−80 %', org: 'Medianet', label: { fr: "de traitement manuel sur l'analyse des contrats et des réclamations", en: 'manual processing when analysing contracts and complaints' } },
]

export const expertises: { id: string; title: T; problem: T; delivers: T[]; projects: string[] }[] = [
  {
    id: 'documents',
    title: { fr: 'Automatiser la lecture des documents', en: 'Automating document reading' },
    problem: { fr: 'Contrats, factures et réclamations contiennent la réponse, mais les relire un par un prend trop de temps.', en: 'Contracts, invoices and complaints hold the answer, but reading them one by one takes too long.' },
    delivers: [
      { fr: 'Extraction et comparaison par IA générative (LLM, RAG)', en: 'Extraction and comparison with generative AI (LLM, RAG)' },
      { fr: 'Signalement des erreurs et des écarts', en: 'Alerts on errors and discrepancies' },
      { fr: 'Mise en production', en: 'Release to production' },
    ],
    projects: ['tf-bank', 'medianet'],
  },
  {
    id: 'pipelines',
    title: { fr: 'Construire des pipelines de données', en: 'Building data pipelines' },
    problem: { fr: 'Les analyses attendent, parce que les données sont préparées à la main.', en: 'Analyses are held up because the data is prepared by hand.' },
    delivers: [
      { fr: 'Collecte, nettoyage et agrégation en Python et SQL', en: 'Collection, cleaning and aggregation in Python and SQL' },
      { fr: 'Contrôle de la qualité des données', en: 'Data quality checks' },
      { fr: 'API et services sécurisés', en: 'Secure APIs and services' },
    ],
    projects: ['perf-analysis', 'devops'],
  },
  {
    id: 'models',
    title: { fr: 'Entraîner des modèles utiles', en: 'Training useful models' },
    problem: { fr: 'Des centaines de dossiers se ressemblent, sans que personne ne sache lesquels traiter ensemble.', en: 'Hundreds of files look alike, and nobody knows which ones belong together.' },
    delivers: [
      { fr: 'Segmentation et recommandation', en: 'Segmentation and recommendation' },
      { fr: 'Comparaison et amélioration des modèles', en: 'Model comparison and improvement' },
      { fr: 'Explication des résultats aux équipes', en: 'Results explained to the teams' },
    ],
    projects: ['medianet', 'medicines'],
  },
  {
    id: 'dashboards',
    title: { fr: 'Rendre les chiffres lisibles', en: 'Making figures readable' },
    problem: { fr: 'Les indicateurs existent, mais ils sont dispersés dans des fichiers que personne n’ouvre.', en: 'The indicators exist, but they are scattered across files nobody opens.' },
    delivers: [
      { fr: 'Tableaux de bord Power BI', en: 'Power BI dashboards' },
      { fr: 'Suivi en temps réel', en: 'Real-time tracking' },
      { fr: 'Synthèses pour la décision', en: 'Summaries for decision-makers' },
    ],
    projects: ['bvmt', 'tf-bank'],
  },
]

export const method: { title: T; text: T }[] = [
  { title: { fr: 'Comprendre la décision', en: 'Understand the decision' }, text: { fr: "Qui décide, à quel moment, et qu'est-ce qui lui manque ?", en: 'Who decides, when, and what are they missing?' } },
  { title: { fr: 'Fiabiliser les données', en: 'Make the data reliable' }, text: { fr: 'Nettoyer et structurer avant de modéliser.', en: 'Clean and structure before modelling.' } },
  { title: { fr: 'Choisir le plus simple', en: 'Choose the simplest option' }, text: { fr: "Un tableau de bord s'il suffit, une IA si elle apporte plus.", en: 'A dashboard if that is enough, AI if it adds more.' } },
  { title: { fr: 'Mesurer et livrer', en: 'Measure and deliver' }, text: { fr: "Chiffrer le gain, puis mettre l'outil entre les mains de l'équipe.", en: 'Quantify the gain, then put the tool in the team’s hands.' } },
]

export const skills: { group: T; items: Text[] }[] = [
  { group: { fr: 'Langages et données', en: 'Languages and data' }, items: ['Python (pandas, NumPy)', 'SQL', 'PostgreSQL', 'SAS'] },
  { group: { fr: 'IA générative', en: 'Generative AI' }, items: ['LLM', 'RAG', { fr: 'agents', en: 'agents' }, 'LangChain', 'Claude'] },
  { group: { fr: 'Machine learning', en: 'Machine learning' }, items: ['scikit-learn', 'K-means', 'NLP', { fr: "détection d'objet", en: 'object detection' }, { fr: 'prédiction de ventes', en: 'sales forecasting' }] },
  { group: { fr: 'Data engineering', en: 'Data engineering' }, items: ['ETL / ELT', 'Spark (PySpark)', 'Databricks', 'Airflow', 'Docker', 'Git', { fr: 'qualité des données', en: 'data quality' }] },
  { group: { fr: 'Cloud', en: 'Cloud' }, items: ['Microsoft Azure (Data Factory, Fabric)', 'AWS', 'Google Cloud'] },
  { group: { fr: 'Visualisation', en: 'Visualisation' }, items: ['Power BI', 'Excel', { fr: 'tableaux de bord en temps réel', en: 'real-time dashboards' }] },
  { group: { fr: 'Développement', en: 'Development' }, items: [{ fr: 'API REST', en: 'REST APIs' }, '.NET Core', 'Angular', { fr: 'sécurité JWT', en: 'JWT security' }] },
  { group: { fr: "Travail d'équipe", en: 'Teamwork' }, items: ['Agile, Scrum', 'Jira', { fr: "chef d'équipe en association", en: 'team leader in an association' }] },
  { group: { fr: 'Langues', en: 'Languages' }, items: [{ fr: 'français C1', en: 'French C1' }, { fr: 'anglais C1', en: 'English C1' }] },
]

/* These lists stay empty until there is something true to publish.
   Each section appears on the site as soon as its list has an entry. */
export const testimonials: Testimonial[] = []
export const certifications: Credential[] = []
export const awards: Credential[] = []
export const articles: Article[] = []
