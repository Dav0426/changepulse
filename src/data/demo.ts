import type { Analysis } from "../lib/types";
import { makeSeed } from "../lib/engine";

export const KPIS = [
  { key: "projects", label: "Projets suivis", value: "11", icon: "FolderKanban" },
  { key: "teams", label: "Équipes évaluées", value: "37", icon: "Users" },
  { key: "prep", label: "Niveau moyen de préparation", value: "72 %", icon: "Gauge" },
  { key: "risks", label: "Risques prioritaires identifiés", value: "16", icon: "AlertTriangle" },
];

export const SIGNAL = {
  title: "Une équipe pilote nécessite un accompagnement renforcé",
  text: "L'équipe « Support client » présente une confiance faible dans le nouvel outil et un besoin élevé de formation pratique.",
  target: "cp-demo-rh",
};

export const PREP_BY_TEAM = [
  { name: "RH", value: 81 },
  { name: "Finance", value: 74 },
  { name: "Support client", value: 58 },
  { name: "Managers", value: 69 },
  { name: "Opérations", value: 77 },
];

export const RECENT_PROJECTS = [
  { id: "cp-demo-rh", name: "Portail RH", prep: 74, status: "À accompagner" as const },
  { id: "cp-demo-crm", name: "Nouvel outil CRM", prep: 61, status: "Risque élevé" as const },
  { id: "cp-demo-ia", name: "Assistant IA interne", prep: 68, status: "À piloter" as const },
  { id: "cp-demo-it", name: "Plateforme de demandes IT", prep: 83, status: "Déploiement possible" as const },
];

export const PRIORITY_ACTIONS = [
  "Former les équipes les moins confiantes",
  "Créer un réseau d'ambassadeurs",
  "Clarifier les bénéfices du nouvel outil",
  "Préparer une phase pilote",
  "Organiser un recueil de retours utilisateurs",
];

export const EXAMPLE_DESCRIPTION =
  "L'entreprise souhaite remplacer les demandes de congés envoyées par e-mail par un portail RH unique. Les collaborateurs devront créer leurs demandes sur le portail, les managers devront les valider en ligne et les RH devront utiliser un tableau de bord centralisé. Le projet concerne 280 collaborateurs et 35 managers.";

function daysAgo(n: number): string { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString(); }

export const SEED_ANALYSES: Analysis[] = [
  makeSeed("rh", { id: "cp-demo-rh", title: "Portail RH", department: "Ressources humaines", createdAt: daysAgo(1) }),
  makeSeed("crm", { id: "cp-demo-crm", title: "Nouveau CRM", department: "Commercial", createdAt: daysAgo(3) }),
  makeSeed("ia", { id: "cp-demo-ia", title: "Assistant IA interne", department: "Direction digitale", createdAt: daysAgo(5) }),
  makeSeed("materiel", { id: "cp-demo-it", title: "Outil de demandes IT", department: "Systèmes d'information", createdAt: daysAgo(7) }),
  makeSeed("collab", { id: "cp-demo-collab", title: "Migration collaborative", department: "Transformation", createdAt: daysAgo(10) }),
  makeSeed("generique", { id: "cp-demo-formation", title: "Application de formation interne", department: "Formation", createdAt: daysAgo(13) }),
];

export const DEMO_CASES = [
  { id: "cp-demo-rh", title: "Portail RH", icon: "UserCog", prep: 72, risk: "modéré", action: "formation managers", desc: "Remplacer les demandes par e-mail par un portail RH unique." },
  { id: "cp-demo-crm", title: "Nouveau CRM", icon: "Briefcase", prep: 61, risk: "élevé", action: "accompagnement commercial", desc: "Centraliser le suivi client et les opportunités commerciales." },
  { id: "cp-demo-ia", title: "Assistant IA interne", icon: "Bot", prep: 68, risk: "modéré", action: "communication et garde-fous", desc: "Aider les équipes à rechercher l'information interne." },
  { id: "cp-demo-it", title: "Digitalisation des demandes de matériel", icon: "Laptop", prep: 83, risk: "faible", action: "pilote court", desc: "Formulaire interne unique pour les demandes de matériel." },
  { id: "cp-demo-collab", title: "Migration vers une plateforme collaborative", icon: "Users2", prep: 65, risk: "modéré", action: "réseau d'ambassadeurs", desc: "Plateforme unique de partage et de travail d'équipe." },
];

// Insights
export const INSIGHT_OF_WEEK =
  "Dans les scénarios simulés, les projets accompagnés par des managers formés et un pilote progressif présentent un niveau de préparation supérieur de 18 points.";

export const AVG_PREP = 72;
export const PROGRESSIVE_RATE = 78;

export const RISK_TREND = [
  { week: "S-5", value: 24 }, { week: "S-4", value: 22 }, { week: "S-3", value: 19 },
  { week: "S-2", value: 18 }, { week: "S-1", value: 16 }, { week: "S", value: 16 },
];

export const TEAMS_READIEST = [
  { label: "Ressources humaines", value: 82 },
  { label: "Finance", value: 76 },
  { label: "Opérations", value: 71 },
];
export const TEAMS_SUPPORT = [
  { label: "Support client", value: 58 },
  { label: "Managers", value: 68 },
  { label: "Commercial", value: 63 },
];

export const TOP_FREINS = [
  { label: "Manque de formation", value: 28 },
  { label: "Communication insuffisante", value: 22 },
  { label: "Résistance au changement", value: 19 },
  { label: "Manque de temps", value: 14 },
  { label: "Outil perçu comme complexe", value: 10 },
  { label: "Support insuffisant", value: 7 },
];

export const TRAINING_IMPACT = [
  { name: "Sans formation", value: 54 },
  { name: "Formation pratique", value: 78 },
];
