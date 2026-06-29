import type { Pillar, RiskItem, RoadmapPhase } from "../lib/types";

// Équipes : offset relatif à la préparation globale + contenu qualitatif fixe
export interface TeamProfile {
  name: string;
  offset: number;
  profil: string;
  reco: string;
  forces: string[];
  freins: string[];
  messages: string[];
  formationFormat: string;
  indicateurs: string[];
}

export const TEAM_PROFILES: TeamProfile[] = [
  {
    name: "Ressources humaines", offset: 10, profil: "Ambassadeurs",
    reco: "Impliquer dans les tests et la communication.",
    forces: ["Forte compréhension du projet", "Motivation à simplifier les démarches", "Relais naturel auprès des équipes"],
    freins: ["Charge de travail pendant la transition", "Besoin d'outils de suivi fiables"],
    messages: ["« Vous êtes au cœur de ce projet »", "« Le portail réduit les e-mails et les erreurs »"],
    formationFormat: "Atelier avancé + rôle de référent",
    indicateurs: ["Taux de demandes traitées via le portail", "Délai moyen de traitement"],
  },
  {
    name: "Managers", offset: -4, profil: "Soutien à renforcer",
    reco: "Organiser une formation de validation et de pilotage.",
    forces: ["Rôle clé dans la validation", "Proximité avec les équipes"],
    freins: ["Disponibilité limitée", "Crainte d'une surcharge", "Besoin de maîtriser l'outil avant les équipes"],
    messages: ["« Votre soutien rassure les équipes »", "« La validation en ligne vous fait gagner du temps »"],
    formationFormat: "Formation dédiée managers (validation & pilotage)",
    indicateurs: ["Taux de validation manager", "Temps de validation moyen"],
  },
  {
    name: "Support client", offset: -14, profil: "À accompagner",
    reco: "Prévoir des sessions pratiques courtes et fréquentes.",
    forces: ["Habitude des outils du quotidien", "Sens du service"],
    freins: ["Confiance faible dans le nouvel outil", "Besoin élevé de formation pratique", "Forte charge opérationnelle"],
    messages: ["« L'outil simplifie vos démarches du quotidien »", "« Un support dédié vous accompagne »"],
    formationFormat: "Sessions pratiques courtes et fréquentes",
    indicateurs: ["Taux d'activation des comptes", "Volume de demandes d'assistance"],
  },
  {
    name: "Finance", offset: 4, profil: "Utilisateurs structurés",
    reco: "Proposer des guides détaillés.",
    forces: ["Rigueur et appétence pour les process clairs", "Bonne autonomie"],
    freins: ["Exigence de fiabilité des données", "Peu de tolérance aux bugs"],
    messages: ["« Des données fiables et traçables »", "« Des guides détaillés à votre disposition »"],
    formationFormat: "Guides détaillés + session Q/R",
    indicateurs: ["Taux d'erreurs de saisie", "Taux de finalisation des démarches"],
  },
  {
    name: "Opérations", offset: -1, profil: "Pragmatique",
    reco: "Montrer les gains de temps concrets.",
    forces: ["Orientation résultats", "Adoption rapide si bénéfice clair"],
    freins: ["Peu de temps pour se former", "Besoin de preuves concrètes"],
    messages: ["« Moins d'e-mails, plus de temps utile »", "« Un outil simple, pensé pour le terrain »"],
    formationFormat: "Tutoriels courts + démonstration terrain",
    indicateurs: ["Nombre d'utilisateurs actifs", "Utilisation réelle des fonctionnalités"],
  },
];

export const RISKS: RiskItem[] = [
  { title: "Manque de formation", impact: 82, probability: 70, team: "Support client", action: "Mettre en place des ateliers pratiques courts et fréquents.", responsable: "Responsable formation", statut: "Ouvert" },
  { title: "Résistance de certains managers", impact: 78, probability: 55, team: "Managers", action: "Former les managers avant le lancement et clarifier leur rôle.", responsable: "Sponsor du projet", statut: "En cours" },
  { title: "Outil perçu comme complexe", impact: 64, probability: 52, team: "Toutes", action: "Simplifier le parcours et proposer des tutoriels guidés.", responsable: "Product Owner", statut: "Surveillé" },
  { title: "Manque de communication", impact: 60, probability: 48, team: "Toutes", action: "Plan de communication avant / pendant / après le déploiement.", responsable: "Communication interne", statut: "Ouvert" },
  { title: "Saturation des équipes pendant le déploiement", impact: 66, probability: 44, team: "Opérations", action: "Déployer progressivement par équipe pour lisser la charge.", responsable: "Chef de projet", statut: "Surveillé" },
  { title: "Questions sur les données personnelles", impact: 58, probability: 36, team: "RH", action: "Expliquer clairement l'usage des données et les garde-fous.", responsable: "DPO", statut: "En cours" },
  { title: "Support insuffisant après le lancement", impact: 72, probability: 50, team: "Support client", action: "Renforcer le support les premières semaines et tracer les incidents.", responsable: "Responsable support", statut: "Ouvert" },
];

export const LEVERS = [
  "Ambassadeurs internes",
  "Formation par cas pratiques",
  "Communication avant / pendant / après",
  "Groupe pilote",
  "Tutoriels courts",
  "Canal de support",
  "Suivi des retours utilisateurs",
  "Reconnaissance des premiers utilisateurs",
];

export const IMMEDIATE_PRIORITY =
  "Former les managers avant le lancement : ils jouent un rôle clé dans la confiance des équipes et la validation des demandes.";

export const PILLARS: Pillar[] = [
  { key: "comm", title: "Communication", icon: "Megaphone", items: ["Annonce du projet", "Explication des bénéfices", "Calendrier clair", "FAQ", "Messages adaptés à chaque équipe"] },
  { key: "form", title: "Formation", icon: "GraduationCap", items: ["Formation managers", "Tutoriels vidéo courts", "Ateliers pratiques", "Sessions de questions / réponses", "Guides pas à pas"] },
  { key: "support", title: "Support", icon: "LifeBuoy", items: ["Canal d'assistance", "Référents internes", "Support renforcé pendant le lancement", "Suivi des incidents", "Feedback rapide"] },
  { key: "mesure", title: "Mesure et amélioration", icon: "LineChart", items: ["Taux d'activation", "Taux de demandes créées sur le portail", "Taux d'erreurs", "Satisfaction utilisateur", "Questions fréquentes", "Taux de validation manager"] },
];

export const BEFORE_LIST = ["Utilisateurs peu informés", "Formation unique trop théorique", "Support insuffisant", "Managers non préparés", "Adoption lente"];
export const AFTER_LIST = ["Communication claire", "Pilote progressif", "Formation pratique", "Réseau d'ambassadeurs", "Indicateurs suivis", "Support accessible"];

export const ROADMAP: RoadmapPhase[] = [
  { range: "0 à 30 jours", goal: "Préparer et mobiliser", actions: ["Identifier les équipes pilotes", "Présenter le projet", "Former les managers", "Construire la FAQ", "Choisir les ambassadeurs", "Définir les indicateurs de succès"], responsable: "Sponsor & chef de projet", livrables: ["Plan de communication", "FAQ v1", "Liste d'ambassadeurs"], indicateur: "Managers formés et pilotes identifiés", risque: "Sponsor peu visible", priority: "haute" },
  { range: "31 à 60 jours", goal: "Piloter et ajuster", actions: ["Lancer le pilote", "Organiser les ateliers pratiques", "Recueillir les retours", "Corriger les problèmes", "Améliorer les guides", "Préparer la communication de généralisation"], responsable: "Product Owner & formation", livrables: ["Pilote opérationnel", "Guides v2", "Synthèse des retours"], indicateur: "Satisfaction pilote ≥ 75 %", priority: "haute", risque: "Retours non pris en compte" },
  { range: "61 à 90 jours", goal: "Généraliser et stabiliser", actions: ["Déployer progressivement", "Suivre les taux d'adoption", "Maintenir le support", "Organiser des points d'amélioration", "Valoriser les premiers résultats", "Stabiliser le dispositif"], responsable: "Chef de projet & support", livrables: ["Déploiement généralisé", "Tableau de bord d'adoption"], indicateur: "Taux d'adoption ≥ 70 %", risque: "Support qui retombe trop tôt", priority: "moyenne" },
];

export const SUCCESS_INDICATORS = [
  "Taux d'activation des comptes",
  "Nombre d'utilisateurs actifs",
  "Taux de finalisation des démarches",
  "Satisfaction utilisateur",
  "Volume de demandes d'assistance",
  "Nombre de retours positifs",
  "Utilisation réelle des fonctionnalités",
];
