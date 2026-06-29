export type ScenarioKey = "rh" | "crm" | "ia" | "materiel" | "collab" | "generique";
export type RiskLevel = "Faible" | "Modéré" | "Élevé";

export interface RadarPoint { axis: string; value: number; }

export interface Team {
  name: string;
  score: number;
  confiance: number;
  formation: number;
  risk: RiskLevel;
  profil: string;
  reco: string;
  forces: string[];
  freins: string[];
  messages: string[];
  formationFormat: string;
  priorite: "haute" | "moyenne" | "normale";
  indicateurs: string[];
}

export interface RiskItem {
  title: string;
  impact: number; // 0-100
  probability: number; // 0-100
  team: string;
  action: string;
  responsable: string;
  statut: "Ouvert" | "En cours" | "Surveillé";
}

export interface RoadmapPhase {
  range: string;
  goal: string;
  actions: string[];
  responsable: string;
  livrables: string[];
  indicateur: string;
  risque: string;
  priority: "haute" | "moyenne" | "normale";
}

export interface Pillar {
  key: string;
  title: string;
  icon: string;
  items: string[];
}

export interface BeforeAfter {
  preparation: [number, number];
  risk: [string, string];
  satisfaction: [number, number];
  adoption: [number, number];
}

export interface Answers { [k: string]: number; } // q1..q10 (1-5)

export interface AnalysisInput {
  name: string;
  department: string;
  changeType: string;
  users: number;
  description: string;
  targetDate: string;
  replaced: string;
  changeLevel: string;
  importance: string;
  scenario: ScenarioKey;
  answers: Answers;
  managerSupport: "Faible" | "Moyen" | "Fort";
  training: "Aucun" | "Découverte" | "Formation pratique" | "Formation complète + support";
  deployMode: "Tout d'un coup" | "Progressif par équipe" | "Pilote puis généralisation";
  communication: "Minimal" | "Standard" | "Renforcé";
  basePrep?: number;
}

export interface Scores {
  comprehension: number;
  confiance: number;
  formation: number;
  communication: number;
  soutien: number;
  participation: number;
  simplicite: number;
  support: number;
  risque: number;
}

export interface Analysis {
  id: string;
  createdAt: string;
  title: string;
  subtitle: string;
  scenario: ScenarioKey;
  department: string;
  changeType: string;
  users: number;
  preparation: number;
  riskLevel: RiskLevel;
  riskScore: number;
  teamsReady: number;
  trainingNeed: "Faible" | "Modéré" | "Élevé";
  managerSupport: number;
  recommendation: string;
  scores: Scores;
  radar: RadarPoint[];
  teams: Team[];
  risks: RiskItem[];
  levers: string[];
  immediatePriority: string;
  pillars: Pillar[];
  beforeAfter: BeforeAfter;
  roadmap: RoadmapPhase[];
  forces: string[];
  freins: string[];
  mainReco: string;
  reportContext: string;
  hypothesisNote: string;
  successIndicators: string[];
}

export type ProjectStatus = "Déploiement possible" | "À piloter" | "À accompagner" | "Risque élevé";
