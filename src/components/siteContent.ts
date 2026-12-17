export type Language = 'fr' | 'en';
type Pair = [string, string];
export const tr = (l: Language, pair: Pair) => pair[l === 'fr' ? 0 : 1];

export const navigation: { id: string; label: Pair }[] = [
  { id: 'expertise', label: ['Expertises', 'Capabilities'] },
  { id: 'solutions', label: ['Solutions', 'Solutions'] },
  { id: 'method', label: ['Notre approche', 'Our approach'] },
  { id: 'academy', label: ['Formations', 'Academy'] },
  { id: 'about', label: ['À propos', 'About'] },
];
export const expertise: { symbol: string; title: Pair; description: Pair; tags: string[] }[] = [
  {symbol:'↗', title:['Stratégie IA & conseil','AI strategy & advisory'], description:['Auditer votre maturité, identifier les cas d’usage prioritaires, construire une feuille de route et des indicateurs de valeur.','Assess AI maturity, prioritise use cases, and build an actionable roadmap with clear success metrics.'],tags:['AI Readiness','Roadmap','Gouvernance / Governance']},
  {symbol:'✧',title:['IA générative & agents','Generative & agentic AI'],description:['Assistants métier, systèmes RAG, orchestration d’agents et automatisation de workflows avec validation humaine.','Business copilots, retrieval-augmented generation, agent orchestration and human-in-the-loop workflows.'],tags:['LLM','RAG','LangGraph','MCP']},
  {symbol:'≋',title:['Data Engineering & Cloud','Data engineering & cloud'],description:['Construire des architectures de données fiables : ingestion, transformation, orchestration, stockage et qualité.','Build reliable data architectures across ingestion, transformation, orchestration, storage and quality.'],tags:['Python','SQL','Spark','Airflow']},
  {symbol:'◫',title:['Machine Learning & Data Science','Machine learning & data science'],description:['Transformer vos données en modèles prédictifs, systèmes de recommandation et outils de décision évalués.','Turn data into predictive models, recommendation systems and validated decision-support tools.'],tags:['PyTorch','Scikit-learn','Forecasting']},
  {symbol:'⌁',title:['MLOps & LLMOps','MLOps & LLMOps'],description:['Industrialiser les modèles avec CI/CD, évaluation, observabilité, maîtrise des coûts et suivi en production.','Bring models to production with CI/CD, evaluation, observability, cost control and ongoing monitoring.'],tags:['MLflow','Docker','Kubernetes','Evaluation']},
  {symbol:'▥',title:['Business Intelligence & Analytics','Business intelligence & analytics'],description:['Concevoir des tableaux de bord, modèles sémantiques et indicateurs fiables pour piloter la performance.','Design dashboards, semantic models and reliable metrics to drive performance.'],tags:['Power BI','Tableau','Data modelling']},
];
export const solutions: { id: string; title: Pair; desc: Pair; value: Pair; tag: string; icon: string }[] = [
 {id:'knowledge',title:['Assistant documentaire intelligent','Intelligent knowledge assistant'],desc:['Retrouvez les réponses dans vos documents internes, avec citations des sources, contrôle des accès et traçabilité.','Find answers in internal documents with source citations, access controls and traceability.'],value:['Réduire le temps de recherche','Reduce time spent searching'],tag:'RAG / LLM',icon:'◈'},
 {id:'automation',title:['Automatisation des opérations','Operations automation'],desc:['Orchestrez le traitement des demandes, l’extraction de documents et les tâches répétitives avec des agents supervisés.','Orchestrate request processing, document extraction and repetitive tasks with supervised agents.'],value:['Libérer les équipes des tâches manuelles','Free teams from manual tasks'],tag:'AGENTIC AI',icon:'↻'},
 {id:'analytics',title:['Prévision et pilotage de la performance','Forecasting & performance management'],desc:['Construisez une vision unifiée de vos données pour anticiper la demande, suivre vos KPI et détecter les anomalies.','Unify data to forecast demand, track KPIs and spot anomalies.'],value:['Améliorer la qualité des décisions','Improve decision quality'],tag:'DATA / ML / BI',icon:'▥'},
];
export const sectors: { title: Pair; desc: Pair }[] = [
 {title:['Entreprises & ETI','Companies & mid-market'],desc:['Productivité, relation client, finance, opérations et pilotage.','Productivity, customer service, finance, operations and decision-making.']},
 {title:['Institutions & secteur public','Institutions & public sector'],desc:['Modernisation des services, gestion des connaissances et données d’aide à la décision.','Service modernisation, knowledge management and decision-support data.']},
 {title:['Éducation & formation','Education & training'],desc:['Personnalisation des parcours, assistants pédagogiques et montée en compétences.','Personalised learning, educational assistants and skills development.']},
 {title:['Finance & services','Finance & services'],desc:['Analyse, automatisation documentaire, détection d’anomalies et workflows contrôlés.','Analytics, document automation, anomaly detection and controlled workflows.']},
];
export const steps: { title: Pair; desc: Pair; output: Pair }[] = [
 {title:['Comprendre','Understand'],desc:['Cadrer les enjeux, les données, les risques et les résultats attendus.','Define objectives, data, risks and expected outcomes.'],output:['Feuille de route & KPI','Roadmap & KPIs']},
 {title:['Expérimenter','Experiment'],desc:['Prototyper les usages prioritaires et évaluer la faisabilité sur des scénarios réels.','Prototype priority use cases and assess feasibility with real scenarios.'],output:['POC ou MVP évalué','Evaluated POC or MVP']},
 {title:['Industrialiser','Industrialise'],desc:['Intégrer la solution dans votre SI avec des tests, des garde-fous et du monitoring.','Integrate into existing systems with testing, safeguards and monitoring.'],output:['Solution déployable','Deployable solution']},
 {title:['Pérenniser','Sustain'],desc:['Mesurer l’impact, accompagner les équipes et améliorer l’expérience en continu.','Measure impact, enable teams and continuously improve the experience.'],output:['Transfert & suivi','Enablement & monitoring']},
];
export const courseGroups: { key: string; label: Pair }[] = [
 {key:'all',label:['Tous les parcours','All programmes']},
 {key:'ai',label:['IA générative','Generative AI']},
 {key:'data',label:['Data & ML','Data & ML']},
 {key:'ops',label:['MLOps & Cloud','MLOps & Cloud']},
 {key:'bi',label:['Business Intelligence','Business intelligence']},
];
export const courses: { category: string; title: Pair; level: Pair; desc: Pair; topics: string[] }[] = [
 {category:'ai',title:['IA générative pour les métiers','Generative AI for business'],level:['Accessible à tous','All levels'],desc:['Comprendre les modèles génératifs, identifier les bons usages et créer des workflows sécurisés.','Understand generative models, select the right use cases and create secure workflows.'],topics:['Prompting','AI literacy','Responsible AI']},
 {category:'ai',title:['LLM, RAG & agents IA','LLMs, RAG & AI agents'],level:['Technique','Technical'],desc:['Développer des assistants sur documents et des agents, puis les évaluer sur des cas réels.','Develop document assistants and agents, then evaluate them on real-world use cases.'],topics:['LangChain','LangGraph','RAG','Evaluation']},
 {category:'data',title:['Data Science & Machine Learning','Data science & machine learning'],level:['Débutant à avancé','Beginner to advanced'],desc:['Préparer les données, entraîner et comparer des modèles et interpréter leurs résultats.','Prepare data, train and compare models and interpret results.'],topics:['Python','Pandas','Scikit-learn','ML']},
 {category:'data',title:['Data Engineering','Data engineering'],level:['Technique','Technical'],desc:['Construire et orchestrer des pipelines de données robustes et testables.','Build and orchestrate robust, testable data pipelines.'],topics:['SQL','Spark','Airflow','ETL/ELT']},
 {category:'ops',title:['MLOps & LLMOps','MLOps & LLMOps'],level:['Avancé','Advanced'],desc:['Mettre en place des pipelines de déploiement, tests, observabilité et évaluation continue.','Set up deployment pipelines, testing, observability and continuous evaluation.'],topics:['MLflow','Docker','CI/CD','Monitoring']},
 {category:'bi',title:['Power BI & Data visualisation','Power BI & data visualisation'],level:['Débutant à avancé','Beginner to advanced'],desc:['Modéliser les données, créer des mesures et des rapports adaptés aux décisions métier.','Model data, build measures and create reports tailored to business decisions.'],topics:['Power Query','DAX','Power BI','Analytics']},
];
export const commitments: { title: Pair; desc: Pair }[] = [
 {title:['Confidentialité & souveraineté','Privacy & sovereignty'],desc:['Choix d’hébergement et politiques d’accès adaptés à vos contraintes.','Hosting choices and access policies suited to your requirements.']},
 {title:['IA responsable','Responsible AI'],desc:['Évaluation des risques, supervision humaine et documentation des limites.','Risk assessment, human oversight and documented limitations.']},
 {title:['Impact mesurable','Measurable impact'],desc:['Objectifs explicites, critères d’acceptation et mesure des résultats.','Explicit goals, acceptance criteria and outcome measurement.']},
 {title:['Transfert de compétences','Knowledge transfer'],desc:['Des solutions documentées et des équipes accompagnées vers l’autonomie.','Documented solutions and teams supported towards autonomy.']},
];
