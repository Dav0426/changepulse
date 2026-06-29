import type { ScenarioKey, RiskLevel, Answers } from "../lib/types";

export interface ScenarioMeta {
  key: ScenarioKey;
  title: string;
  icon: string;
  short: string;
  subtitle: string;
  changeType: string;
  users: number;
  complexity: "faible" | "modérée" | "élevée";
  accompaniment: "léger" | "standard" | "renforcé";
  basePrep: number;
  baseRisk: RiskLevel;
  mainReco: string;
  forces: string[];
  freins: string[];
  reportContext: string;
}

export const SCENARIOS: Record<ScenarioKey, ScenarioMeta> = {
  rh: {
    key: "rh", title: "Déploiement d'un portail RH", icon: "UserCog", short: "Portail RH",
    subtitle: "Le projet présente un potentiel d'adoption positif, à condition de renforcer la formation pratique et l'accompagnement des managers.",
    changeType: "Portail RH", users: 315, complexity: "modérée", accompaniment: "renforcé", basePrep: 72, baseRisk: "Modéré",
    mainReco: "Lancer un pilote avec une équipe volontaire, former les managers avant les collaborateurs, proposer des tutoriels simples et créer un canal de support pendant les premières semaines.",
    forces: ["Projet compris par la majorité des équipes", "Bénéfice concret pour les RH", "Réduction des e-mails et des erreurs", "Suivi plus clair des demandes"],
    freins: ["Manque de formation pratique", "Managers peu disponibles", "Peur du changement", "Manque de support après lancement"],
    reportContext: "L'entreprise remplace les demandes de congés par e-mail par un portail RH unique : création des demandes en ligne, validation par les managers, suivi RH centralisé.",
  },
  crm: {
    key: "crm", title: "Mise en place d'un nouveau CRM", icon: "Briefcase", short: "Nouveau CRM",
    subtitle: "L'adoption dépendra fortement de l'implication des équipes commerciales et d'un accompagnement de proximité.",
    changeType: "Outil CRM", users: 140, complexity: "élevée", accompaniment: "renforcé", basePrep: 61, baseRisk: "Élevé",
    mainReco: "Impliquer les commerciaux dès la conception, démontrer le gain concret sur leur quotidien, et accompagner le changement par un coaching de proximité.",
    forces: ["Vision 360° du client attendue", "Meilleur suivi des opportunités", "Données centralisées", "Reporting facilité"],
    freins: ["Crainte d'un outil de contrôle", "Saisie perçue comme chronophage", "Habitudes commerciales ancrées", "Formation insuffisante"],
    reportContext: "L'entreprise déploie un nouvel outil CRM pour centraliser le suivi client et les opportunités commerciales auprès des équipes de vente.",
  },
  ia: {
    key: "ia", title: "Lancement d'un assistant IA interne", icon: "Bot", short: "Assistant IA interne",
    subtitle: "Un bon potentiel, à condition de clarifier les usages, les limites et les garde-fous de l'outil.",
    changeType: "Assistant IA", users: 220, complexity: "élevée", accompaniment: "renforcé", basePrep: 68, baseRisk: "Modéré",
    mainReco: "Clarifier les cas d'usage et les limites de l'assistant, communiquer sur la protection des données, et accompagner par des exemples concrets validés.",
    forces: ["Gain de temps sur la recherche d'information", "Réponses plus rapides", "Curiosité des équipes", "Soutien de la direction"],
    freins: ["Questions sur la fiabilité des réponses", "Inquiétudes sur les données", "Besoin de transparence", "Risque de mauvais usages"],
    reportContext: "L'entreprise met à disposition un assistant IA interne pour aider les collaborateurs à rechercher de l'information et des procédures.",
  },
  materiel: {
    key: "materiel", title: "Digitalisation des demandes de matériel", icon: "Laptop", short: "Demandes de matériel",
    subtitle: "Un changement simple et bien accueilli : un pilote court suffit avant la généralisation.",
    changeType: "Outil de support interne", users: 480, complexity: "faible", accompaniment: "léger", basePrep: 83, baseRisk: "Faible",
    mainReco: "Lancer un pilote court sur une équipe, capitaliser sur la simplicité de l'outil, puis généraliser rapidement avec une FAQ claire.",
    forces: ["Processus très répétitif et clair", "Gain de temps immédiat", "Faible complexité", "Peu de données sensibles"],
    freins: ["Habitude des demandes par e-mail", "Quelques profils peu à l'aise avec le digital", "Communication à maintenir"],
    reportContext: "L'entreprise digitalise les demandes de matériel (ordinateurs, écrans, badges) via un formulaire interne unique.",
  },
  collab: {
    key: "collab", title: "Migration vers une plateforme collaborative", icon: "Users2", short: "Plateforme collaborative",
    subtitle: "Le succès reposera sur un réseau d'ambassadeurs et une montée en compétence progressive des équipes.",
    changeType: "Nouvel outil collaboratif", users: 360, complexity: "modérée", accompaniment: "standard", basePrep: 65, baseRisk: "Modéré",
    mainReco: "S'appuyer sur un réseau d'ambassadeurs, accompagner la migration des documents, et valoriser les nouveaux usages collaboratifs.",
    forces: ["Meilleur partage de l'information", "Travail d'équipe facilité", "Réduction des e-mails", "Espaces de projet structurés"],
    freins: ["Multiplicité des outils existants", "Perte de repères", "Migration des contenus", "Adoption inégale selon les équipes"],
    reportContext: "L'entreprise migre vers une plateforme collaborative unique pour le partage de documents et le travail d'équipe.",
  },
  generique: {
    key: "generique", title: "Projet de transformation digitale", icon: "Workflow", short: "Projet digital",
    subtitle: "Le projet est viable ; sa réussite dépendra de la clarté de la communication et de l'accompagnement des équipes.",
    changeType: "Autre", users: 250, complexity: "modérée", accompaniment: "standard", basePrep: 70, baseRisk: "Modéré",
    mainReco: "Clarifier les bénéfices, impliquer les équipes tôt, former par la pratique et prévoir un support rapproché au lancement.",
    forces: ["Besoin réel identifié", "Soutien de la direction", "Bénéfices attendus clairs", "Volonté de simplifier"],
    freins: ["Communication à renforcer", "Formation à organiser", "Disponibilité des équipes", "Conduite du changement à structurer"],
    reportContext: "L'entreprise engage un projet de transformation digitale impliquant un changement d'outil et de pratiques pour les équipes.",
  },
};

export const SCENARIO_LIST = (["rh", "crm", "ia", "materiel", "collab"] as ScenarioKey[]).map((k) => SCENARIOS[k]);

export const QUESTIONS = [
  "Les équipes comprennent-elles pourquoi le projet est lancé ?",
  "Les utilisateurs ont-ils été informés suffisamment tôt ?",
  "Les managers soutiennent-ils activement le projet ?",
  "Les collaborateurs ont-ils confiance dans le nouvel outil ?",
  "Une formation est-elle prévue ?",
  "Les utilisateurs auront-ils du temps pour apprendre ?",
  "Les utilisateurs peuvent-ils donner leur avis ?",
  "Le nouvel outil simplifie-t-il réellement le travail ?",
  "Existe-t-il un plan de support après lancement ?",
  "Les risques liés aux données ont-ils été expliqués ?",
];
export const SCALE = ["Pas du tout", "Peu", "Moyennement", "Beaucoup", "Totalement"];

// Presets de démonstration : moyenne ≈ 3.8 (→ qAvg ≈ 70 → préparation ≈ basePrep)
export const DEMO_PRESET: Record<ScenarioKey, Answers> = {
  rh: { q1: 4, q2: 4, q3: 3, q4: 4, q5: 3, q6: 4, q7: 4, q8: 4, q9: 3, q10: 4 },
  crm: { q1: 3, q2: 3, q3: 3, q4: 3, q5: 3, q6: 3, q7: 3, q8: 4, q9: 3, q10: 3 },
  ia: { q1: 4, q2: 3, q3: 4, q4: 3, q5: 4, q6: 4, q7: 3, q8: 4, q9: 3, q10: 3 },
  materiel: { q1: 5, q2: 4, q3: 4, q4: 4, q5: 4, q6: 5, q7: 4, q8: 5, q9: 4, q10: 4 },
  collab: { q1: 4, q2: 3, q3: 3, q4: 4, q5: 3, q6: 4, q7: 4, q8: 3, q9: 3, q10: 4 },
  generique: { q1: 4, q2: 4, q3: 3, q4: 4, q5: 3, q6: 4, q7: 4, q8: 4, q9: 3, q10: 4 },
};

export const EXAMPLE_DESCRIPTION =
  "L'entreprise souhaite remplacer les demandes de congés envoyées par e-mail par un portail RH unique. Les collaborateurs devront créer leurs demandes sur le portail, les managers devront les valider en ligne et les RH devront utiliser un tableau de bord centralisé. Le projet concerne 280 collaborateurs et 35 managers.";
