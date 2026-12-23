import type { Stop, T, Text } from './types'

/** The seven stops drawn under the panorama on the home page. */
export const stations: { year: string; title: T; place: Text; anchor: string }[] = [
  { year: '2019', title: { fr: 'Informatique', en: 'Computer science' }, place: 'ESPRIT', anchor: 'esprit' },
  { year: '2022', title: { fr: 'Développement', en: 'Development' }, place: 'MC and Associates', anchor: 'mc' },
  { year: '2023', title: { fr: 'Analyse de données', en: 'Data analysis' }, place: { fr: 'Bourse de Tunis', en: 'Stock Exchange' }, anchor: 'bvmt' },
  { year: '2024', title: { fr: 'Machine learning', en: 'Machine learning' }, place: 'Medianet', anchor: 'medianet' },
  { year: '2025', title: { fr: 'Data management', en: 'Data management' }, place: 'Paris School of Business', anchor: 'psb' },
  { year: '2026', title: { fr: 'IA générative', en: 'Generative AI' }, place: 'TF Bank', anchor: 'tf-bank' },
  { year: '2027', title: { fr: 'Votre équipe', en: 'Your team' }, place: { fr: 'CDI, avril', en: 'April, permanent' }, anchor: '' },
]

export const journey: Stop[] = [
  { id: 'tf-bank', year: '2026', kind: 'work', org: 'TF Bank', place: 'Paris',
    title: { fr: 'Stagiaire data et automatisation, Moyens Généraux', en: 'Data and automation intern, General Services' },
    dates: { fr: 'Octobre 2026 à avril 2027', en: 'October 2026 to April 2027' },
    points: [
      { fr: "Conception et mise en production d'un outil d'IA (LLM, RAG) qui rapproche factures, reçus et contrats : 87 % des factures traitées sans intervention manuelle", en: 'Designed and shipped an AI tool (LLM, RAG) that matches invoices, receipts and contracts: 87% of invoices handled with no manual work' },
      { fr: 'Détection des erreurs comptables et des hausses de prix non prévues : 70 % de temps de contrôle en moins par facture', en: 'Detection of accounting errors and unexpected price rises: 70% less checking time per invoice' },
      { fr: 'Tableau de bord en temps réel des dépenses et des fournisseurs', en: 'Real-time dashboard of spending and suppliers' },
      { fr: 'Contribution à la réorganisation de la fonction Moyens Généraux', en: 'Contribution to the reorganisation of the General Services function' },
    ], tools: ['LLM', 'RAG', 'Python'] },
  { id: 'psb', year: '2025', kind: 'study', org: 'Paris School of Business', place: 'Paris', title: 'MSc Data Management',
    dates: { fr: 'Septembre 2025 à avril 2027', en: 'September 2025 to April 2027' }, points: [] },
  { id: 'perf-analysis', year: '2025', kind: 'work', org: 'Perf Analysis Consulting', place: '',
    title: { fr: 'Ingénieur data et développement', en: 'Data and software engineer' },
    dates: { fr: 'Mars à août 2025', en: 'March to August 2025' },
    points: [
      { fr: 'Pipelines de données financières, en équipe avec un tech lead et un Product Manager', en: 'Financial data pipelines, working with a tech lead and a Product Manager' },
      { fr: 'Préparation des données automatisée : 50 % de temps de traitement en moins', en: 'Automated data preparation: 50% less processing time' },
      { fr: 'Application de simulation de trading en temps réel, avec modules sécurisés', en: 'Real-time trading simulation application, with secure modules' },
      { fr: "Optimisation des services .NET Core et de l'interface Angular", en: 'Optimisation of the .NET Core services and the Angular interface' },
    ], tools: ['Python', 'SQL', 'PostgreSQL', '.NET Core', 'Angular'] },
  { id: 'medianet', year: '2024', kind: 'work', org: 'Medianet', place: 'Tunis',
    title: { fr: "Ingénieur data et machine learning, stage de fin d'études", en: 'Data and machine learning engineer, final-year internship' },
    dates: { fr: 'Mai à décembre 2024', en: 'May to December 2024' },
    points: [
      { fr: 'Segmentation de plus de 500 contrats par machine learning, avec une précision améliorée de 25 %', en: 'Segmentation of more than 500 contracts with machine learning, with accuracy improved by 25%' },
      { fr: "Analyse automatisée des contrats et des réclamations : 80 % de traitement manuel en moins", en: 'Automated analysis of contracts and complaints: 80% less manual processing' },
    ], tools: ['Python', 'scikit-learn', 'K-means'] },
  { id: 'bvmt', year: '2023', kind: 'work', org: 'Bourse des Valeurs Mobilières de Tunis', place: 'Tunis', title: 'Data analyst',
    dates: { fr: 'Juin à août 2023', en: 'June to August 2023' },
    points: [
      { fr: 'Analyse des données ESG de plus de 50 entreprises cotées', en: 'Analysis of ESG data from more than 50 listed companies' },
      { fr: 'Tableaux de bord Power BI pour suivre et comparer les indicateurs', en: 'Power BI dashboards to track and compare the indicators' },
    ], tools: ['Excel', 'Power BI'] },
  { id: 'mc', year: '2022', kind: 'work', org: 'MC and Associates', place: 'Tunis',
    title: { fr: 'Stagiaire développeur logiciel', en: 'Software developer intern' },
    dates: { fr: 'Juillet à août 2022', en: 'July to August 2022' },
    points: [{ fr: 'Interface de gestion des réclamations avec chat intégré', en: 'Complaints management interface with built-in chat' }], tools: ['Symfony', 'Oracle'] },
  { id: 'esprit', year: '2019', kind: 'study', org: 'ESPRIT', place: 'Tunis',
    title: { fr: "Diplôme d'ingénieur en informatique", en: 'Engineering degree in computer science' },
    dates: { fr: '2019 à 2025, soutenance en janvier 2025', en: '2019 to 2025, final defence in January 2025' }, points: [] },
]
