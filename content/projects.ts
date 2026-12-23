import type { Family, Project, T, Tag } from './types'

export const tagNames: Record<Tag, T> = {
  ia: { fr: 'IA', en: 'AI' },
  data: { fr: 'Data', en: 'Data' },
  finance: { fr: 'Finance', en: 'Finance' },
  dev: { fr: 'Développement', en: 'Development' },
}

export const projects: Project[] = [
  {
    id: 'tf-bank', family: 'work',
    title: { fr: 'Rapprocher les factures et les contrats', en: 'Matching invoices with contracts' },
    summary: { fr: "Un outil d'IA lit chaque facture, retrouve son contrat et signale les écarts.", en: 'An AI tool reads each invoice, finds its contract and flags the discrepancies.' },
    org: 'TF Bank', year: '2026', tags: ['ia', 'finance'],
    tools: ['LLM', 'RAG', 'Python', { fr: 'tableau de bord en temps réel', en: 'real-time dashboard' }],
    study: {
      slug: { fr: 'rapprochement-factures-ia', en: 'ai-invoice-matching' }, art: 'invoice',
      seoTitle: { fr: 'Rapprochement de factures et contrats par IA', en: 'AI invoice and contract matching' },
      context: { fr: "Aux Moyens Généraux d'une banque, chaque facture et chaque reçu doit correspondre à un contrat fournisseur. Une erreur comptable ou une hausse de prix non prévue peut facilement passer inaperçue.", en: 'In a bank’s General Services department, every invoice and receipt has to match a supplier contract. An accounting error or an unexpected price rise can easily go unnoticed.' },
      role: { fr: "Stagiaire data et automatisation : j'ai conçu l'outil et je l'ai mis en production.", en: 'Data and automation intern: I designed the tool and put it into production.' },
      steps: [
        { title: { fr: 'Lire', en: 'Read' }, text: { fr: "L'IA (LLM, RAG) analyse chaque nouvelle facture ou nouveau contrat, dès son arrivée ou à la demande.", en: 'The AI (LLM, RAG) analyses every new invoice or contract, on arrival or on request.' } },
        { title: { fr: 'Rapprocher', en: 'Match' }, text: { fr: 'Factures et reçus sont reliés au contrat du fournisseur.', en: 'Invoices and receipts are linked to the supplier’s contract.' } },
        { title: { fr: 'Alerter', en: 'Alert' }, text: { fr: "L'outil détecte les erreurs comptables, les hausses de prix non prévues au contrat et les écarts.", en: 'The tool detects accounting errors, price rises not covered by the contract and discrepancies.' } },
        { title: { fr: 'Piloter', en: 'Steer' }, text: { fr: 'Un tableau de bord suit en temps réel les dépenses et la performance des fournisseurs.', en: 'A dashboard tracks spending and supplier performance in real time.' } },
      ],
      results: [
        { value: '87 %', label: { fr: 'des factures rapprochées sans intervention manuelle', en: 'of invoices matched with no manual work' } },
        { value: '−70 %', label: { fr: 'de temps de contrôle par facture', en: 'checking time per invoice' } },
        { value: { fr: 'Zéro papier', en: 'No paper' }, label: { fr: 'dans un processus entièrement dématérialisé', en: 'in a fully digital process' } },
      ],
    },
  },
  {
    id: 'perf-analysis', family: 'work',
    title: { fr: 'Simuler le trading en temps réel', en: 'Simulating trading in real time' },
    summary: { fr: 'Des pipelines de données financières et une application pour gérer portefeuilles et transactions.', en: 'Financial data pipelines and an application to manage portfolios and transactions.' },
    org: 'Perf Analysis Consulting', year: '2025', tags: ['data', 'finance', 'dev'],
    tools: ['Python', 'SQL', 'PostgreSQL', '.NET Core', 'Angular', 'Alpha Vantage'],
    study: {
      slug: { fr: 'simulation-trading-temps-reel', en: 'real-time-trading-simulation' }, art: 'market',
      seoTitle: { fr: 'Simulation de trading et pipelines financiers', en: 'Trading simulation and financial pipelines' },
      context: { fr: "Les analyses financières dépendaient de données à préparer, transformer et agréger avant chaque étude. L'équipe voulait aussi simuler des opérations sur des cours réels.", en: 'Financial analyses relied on data that had to be prepared, transformed and aggregated before each study. The team also wanted to simulate trades on real prices.' },
      role: { fr: 'Ingénieur data et développement, en équipe avec un tech lead et un Product Manager.', en: 'Data and software engineer, working with a tech lead and a Product Manager.' },
      steps: [
        { title: { fr: 'Collecter', en: 'Collect' }, text: { fr: "Les cours arrivent en temps réel par l'API Alpha Vantage.", en: 'Prices arrive in real time through the Alpha Vantage API.' } },
        { title: { fr: 'Transformer', en: 'Transform' }, text: { fr: 'Des pipelines Python, SQL et PostgreSQL préparent et agrègent les données.', en: 'Python, SQL and PostgreSQL pipelines prepare and aggregate the data.' } },
        { title: { fr: 'Sécuriser', en: 'Secure' }, text: { fr: 'Portefeuilles et transactions sont protégés par une authentification JWT.', en: 'Portfolios and transactions are protected by JWT authentication.' } },
        { title: { fr: 'Optimiser', en: 'Optimise' }, text: { fr: "Les services .NET Core et l'interface Angular ont été revus pour être plus rapides et plus faciles à maintenir.", en: 'The .NET Core services and the Angular interface were reworked to be faster and easier to maintain.' } },
      ],
      results: [{ value: '−50 %', label: { fr: 'de temps de traitement des analyses financières', en: 'processing time for financial analyses' } }],
    },
  },
  {
    id: 'medianet', family: 'work',
    title: { fr: 'Segmenter plus de 500 contrats', en: 'Segmenting more than 500 contracts' },
    summary: { fr: 'Un modèle regroupe les contrats qui se ressemblent et fait ressortir des profils utiles.', en: 'A model groups similar contracts and brings out useful profiles.' },
    org: 'Medianet', year: '2024', tags: ['ia', 'data'],
    tools: ['Python', 'scikit-learn', 'K-means'],
    study: {
      slug: { fr: 'segmentation-contrats-machine-learning', en: 'contract-segmentation-machine-learning' }, art: 'contracts',
      seoTitle: { fr: 'Segmentation de contrats par machine learning', en: 'Contract segmentation with machine learning' },
      context: { fr: "Contrats et réclamations étaient analysés en grande partie à la main. L'objectif : regrouper ceux qui se ressemblent pour les traiter plus vite.", en: 'Contracts and complaints were largely analysed by hand. The goal was to group similar ones and handle them faster.' },
      role: { fr: "Ingénieur data et machine learning, pendant mon stage de fin d'études.", en: 'Data and machine learning engineer, during my final-year internship.' },
      steps: [
        { title: { fr: 'Préparer', en: 'Prepare' }, text: { fr: 'Nettoyer et transformer les données de plus de 500 contrats.', en: 'Clean and transform the data from more than 500 contracts.' } },
        { title: { fr: 'Regrouper', en: 'Group' }, text: { fr: "L'algorithme K-means, avec scikit-learn, fait apparaître des profils de contrats.", en: 'The K-means algorithm, with scikit-learn, reveals contract profiles.' } },
        { title: { fr: 'Améliorer', en: 'Improve' }, text: { fr: "L'approche de modélisation a été optimisée pour gagner en précision.", en: 'The modelling approach was optimised for better accuracy.' } },
        { title: { fr: 'Automatiser', en: 'Automate' }, text: { fr: "L'analyse des contrats et des réclamations tourne sans saisie répétitive.", en: 'Contract and complaint analysis runs without repetitive data entry.' } },
      ],
      results: [
        { value: '−80 %', label: { fr: 'de traitement manuel', en: 'manual processing' } },
        { value: '+25 %', label: { fr: 'de précision de la segmentation', en: 'segmentation accuracy' } },
      ],
    },
  },
  {
    id: 'bvmt', family: 'work',
    title: { fr: 'Comparer les données ESG de 50 entreprises', en: 'Comparing ESG data from 50 companies' },
    summary: { fr: 'Des données dispersées deviennent des tableaux de bord pour comparer les entreprises cotées.', en: 'Scattered data becomes dashboards that compare listed companies.' },
    org: { fr: 'Bourse de Tunis (BVMT)', en: 'Tunis Stock Exchange (BVMT)' }, year: '2023', tags: ['data', 'finance'], tools: ['Excel', 'Power BI'],
    study: {
      slug: { fr: 'donnees-esg-bourse-de-tunis', en: 'esg-data-tunis-stock-exchange' }, art: 'listed',
      seoTitle: { fr: 'Données ESG de la Bourse de Tunis', en: 'ESG data at the Tunis Stock Exchange' },
      context: { fr: "Les données ESG décrivent l'impact environnemental, social et la gouvernance d'une entreprise. Pour les comparer d'une entreprise cotée à l'autre, il faut d'abord les rassembler et les rendre lisibles.", en: 'ESG data describes a company’s environmental and social impact and its governance. To compare one listed company with another, it first has to be brought together and made readable.' },
      role: { fr: "Data analyst, pendant mon stage d'été à la Bourse des Valeurs Mobilières de Tunis.", en: 'Data analyst, during my summer internship at the Tunis Stock Exchange.' },
      steps: [
        { title: { fr: 'Nettoyer', en: 'Clean' }, text: { fr: 'Les données des entreprises cotées sont préparées sous Excel.', en: 'The data of the listed companies is prepared in Excel.' } },
        { title: { fr: 'Analyser', en: 'Analyse' }, text: { fr: 'Les indicateurs ESG, dont les pratiques de gouvernance, sont étudiés entreprise par entreprise.', en: 'ESG indicators, including governance practices, are studied company by company.' } },
        { title: { fr: 'Suivre', en: 'Track' }, text: { fr: 'Des tableaux de bord Power BI permettent de suivre et de comparer les indicateurs.', en: 'Power BI dashboards make it possible to track and compare the indicators.' } },
      ],
      results: [{ value: '50+', label: { fr: 'entreprises cotées analysées', en: 'listed companies analysed' } }],
    },
  },
  {
    id: 'medicines', family: 'school',
    title: { fr: 'Recommander le bon médicament', en: 'Recommending the right medicine' },
    summary: { fr: "Une IA propose un médicament selon les symptômes, et la meilleure alternative s'il manque.", en: 'An AI suggests a medicine based on symptoms, and the closest alternative if it is unavailable.' },
    org: { fr: "ESPRIT, projet d'équipe", en: 'ESPRIT, team project' }, year: '2023', tags: ['ia'],
    tools: [{ fr: 'machine learning', en: 'machine learning' }],
    study: {
      slug: { fr: 'recommandation-medicaments', en: 'medicine-recommendation' }, art: 'medicine',
      seoTitle: { fr: 'Recommandation de médicaments par IA', en: 'AI medicine recommendation' },
      context: { fr: "En pharmacie, le médicament recherché n'est pas toujours disponible. Il faut alors trouver vite une alternative proche.", en: 'In a pharmacy, the medicine needed is not always available. A close alternative then has to be found quickly.' },
      role: { fr: "Projet d'équipe pendant ma formation d'ingénieur à ESPRIT.", en: 'Team project during my engineering degree at ESPRIT.' },
      steps: [
        { title: { fr: 'Partir du besoin', en: 'Start from the need' }, text: { fr: "L'utilisateur décrit des symptômes ou indique une maladie.", en: 'The user describes symptoms or names a condition.' } },
        { title: { fr: 'Recommander', en: 'Recommend' }, text: { fr: 'La solution propose le médicament le plus adapté.', en: 'The solution suggests the most suitable medicine.' } },
        { title: { fr: 'Remplacer', en: 'Replace' }, text: { fr: "S'il n'est pas disponible, elle propose l'alternative la plus proche.", en: 'If it is unavailable, it suggests the closest alternative.' } },
      ],
      results: [],
    },
  },
  {
    id: 'trading-floor', family: 'school',
    title: { fr: 'Recréer une salle de marché', en: 'Recreating a trading floor' },
    summary: { fr: "Une application web pour suivre les cours en direct et s'entraîner avec un portefeuille virtuel.", en: 'A web application to follow live prices and practise with a virtual portfolio.' },
    org: { fr: 'ESPRIT, projet académique', en: 'ESPRIT, academic project' }, year: '2024', tags: ['dev', 'finance'], tools: ['Next.js', 'Spring Boot', 'Yahoo Finance', 'Chart.js'],
    study: {
      slug: { fr: 'simulation-salle-de-marche', en: 'trading-floor-simulation' }, art: 'floor',
      seoTitle: { fr: 'Simulation de salle de marché', en: 'Trading floor simulation' },
      context: { fr: "Comment observer le comportement des actions et tester ses décisions sans engager d'argent réel ? Le projet recrée l'environnement d'une salle de marché, avec de vrais cours et un portefeuille virtuel.", en: 'How can you observe how stocks behave and test your decisions without risking real money? The project recreates a trading floor, with real prices and a virtual portfolio.' },
      role: { fr: "Projet académique : j'ai développé une application web qui réunit mathématiques financières et données de marché.", en: 'Academic project: I developed a web application that brings together financial mathematics and market data.' },
      steps: [
        { title: { fr: 'Observer', en: 'Observe' }, text: { fr: 'Les cours de Yahoo Finance arrivent en temps réel et s’affichent en graphiques avec Chart.js.', en: 'Yahoo Finance prices arrive in real time and are drawn as charts with Chart.js.' } },
        { title: { fr: 'Analyser', en: 'Analyse' }, text: { fr: "Des indicateurs d'analyse technique aident à lire les tendances.", en: 'Technical analysis indicators help read the trends.' } },
        { title: { fr: 'Décider', en: 'Decide' }, text: { fr: "L'utilisateur achète et vend de façon virtuelle, puis suit son portefeuille.", en: 'The user buys and sells virtually, then follows their portfolio.' } },
      ],
      results: [],
    },
  },
  {
    id: 'devops', family: 'school',
    title: { fr: 'Automatiser la livraison logicielle', en: 'Automating software delivery' },
    summary: { fr: 'Du code à la mise en service, chaque étape est contrôlée puis surveillée automatiquement.', en: 'From code to release, each step is checked and then monitored automatically.' },
    org: { fr: "ESPRIT, projet d'équipe", en: 'ESPRIT, team project' }, year: '2024', tags: ['dev'], tools: ['Git', 'Jenkins', 'SonarQube', 'Nexus', 'Docker', 'Prometheus', 'Grafana'],
    study: {
      slug: { fr: 'chaine-devops', en: 'devops-pipeline' }, art: 'delivery',
      seoTitle: { fr: 'Chaîne DevOps avec Jenkins et Docker', en: 'DevOps pipeline with Jenkins and Docker' },
      context: { fr: "Livrer un logiciel à la main demande de répéter les mêmes gestes, avec un risque d'erreur à chaque fois. L'objectif : automatiser tout le chemin, du dépôt de code à la supervision.", en: 'Releasing software by hand means repeating the same steps, with a risk of error each time. The goal was to automate the whole path, from the code repository to monitoring.' },
      role: { fr: "En équipe sur un dépôt Git commun. J'ai aussi écrit mon propre pipeline Jenkins, avec un script Groovy.", en: 'Working as a team on a shared Git repository. I also wrote my own Jenkins pipeline, with a Groovy script.' },
      steps: [
        { title: { fr: 'Intégrer', en: 'Integrate' }, text: { fr: 'Le code de chaque branche passe par le pipeline Jenkins.', en: 'The code of each branch goes through the Jenkins pipeline.' } },
        { title: { fr: 'Contrôler', en: 'Check' }, text: { fr: 'Les tests automatisés et SonarQube vérifient la qualité du code.', en: 'Automated tests and SonarQube check the quality of the code.' } },
        { title: { fr: 'Livrer', en: 'Deliver' }, text: { fr: "Nexus conserve les versions, Docker met l'application en conteneur.", en: 'Nexus stores the versions, Docker packages the application in a container.' } },
        { title: { fr: 'Surveiller', en: 'Monitor' }, text: { fr: "Prometheus et Grafana suivent l'état de l'application.", en: 'Prometheus and Grafana track the state of the application.' } },
      ],
      results: [],
    },
  },
  {
    id: 'annuity', family: 'school',
    title: { fr: "Calculer le prix d'une rente viagère", en: 'Pricing a life annuity' },
    summary: { fr: "La mortalité d'un groupe d'assurés canadiens permet de calculer la prime juste.", en: 'The mortality of a group of Canadian policyholders is used to work out the right premium.' },
    org: { fr: 'ESPRIT, projet académique', en: 'ESPRIT, academic project' }, year: '2023', tags: ['finance', 'data'], tools: ['R Shiny', 'Power BI', 'Excel'],
    study: {
      slug: { fr: 'tarification-rente-viagere', en: 'life-annuity-pricing' }, art: 'annuity',
      seoTitle: { fr: "Tarification d'une rente viagère", en: 'Life annuity pricing' },
      context: { fr: "Une rente viagère temporaire verse un revenu tant que l'assuré est en vie, pendant une durée fixée. Son prix dépend donc d'une question : combien d'assurés seront encore là chaque année ?", en: 'A temporary life annuity pays an income for a set period, as long as the policyholder is alive. Its price therefore depends on one question: how many policyholders will still be there each year?' },
      role: { fr: "Projet académique : j'ai étudié la mortalité, calculé les primes et présenté les résultats.", en: 'Academic project: I studied mortality, calculated the premiums and presented the results.' },
      steps: [
        { title: { fr: 'Étudier', en: 'Study' }, text: { fr: "Les taux de mortalité sont mesurés sur une cohorte d'assurés canadiens.", en: 'Mortality rates are measured on a cohort of Canadian policyholders.' } },
        { title: { fr: 'Calculer', en: 'Calculate' }, text: { fr: 'Les mathématiques actuarielles donnent la prime pure de la rente.', en: 'Actuarial mathematics gives the pure premium of the annuity.' } },
        { title: { fr: 'Montrer', en: 'Show' }, text: { fr: "Des graphiques interactifs montrent l'évolution de la mortalité.", en: 'Interactive charts show how mortality changes.' } },
      ],
      results: [],
    },
  },
]

export const families: { id: Family; anchor: T; title: T; intro: T }[] = [
  { id: 'work', anchor: { fr: 'professionnels', en: 'professional' }, title: { fr: 'Projets professionnels', en: 'Professional projects' }, intro: { fr: 'En entreprise, pour répondre à un vrai besoin.', en: 'In companies, to meet a real need.' } },
  { id: 'school', anchor: { fr: 'academiques', en: 'academic' }, title: { fr: 'Projets académiques', en: 'Academic projects' }, intro: { fr: 'À ESPRIT, pour apprendre en construisant.', en: 'At ESPRIT, to learn by building.' } },
]
export const inFamily = (family: Family) => projects.filter((p) => p.family === family)
