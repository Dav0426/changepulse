import type { Analysis, AnalysisInput, RadarPoint, RiskLevel, ScenarioKey, Scores, Team } from "./types";
import { SCENARIOS, DEMO_PRESET } from "../data/scenarios";
import { TEAM_PROFILES, RISKS, LEVERS, IMMEDIATE_PRIORITY, PILLARS, ROADMAP, SUCCESS_INDICATORS } from "../data/content";
import { uid, clamp } from "./utils";

const KEYWORDS: Record<Exclude<ScenarioKey, "generique">, string[]> = {
  rh: ["congé", "conge", "absence", "rh", "salarié", "salarie", "manager", "validation", "portail", "onboarding", "contrat"],
  crm: ["client", "commercial", "vente", "prospect", "crm", "suivi client", "opportunité", "opportunite", "compte"],
  ia: ["ia", "assistant", "intelligence artificielle", "chatbot", "recherche", "connaissance", "documentation", "procédure", "procedure"],
  materiel: ["ordinateur", "matériel", "materiel", "écran", "ecran", "téléphone", "telephone", "badge", "équipement", "equipement", "demande interne"],
  collab: ["teams", "collaboration", "document", "partage", "projet", "messagerie", "espace de travail", "plateforme"],
};

export function detectScenario(text: string): ScenarioKey {
  const t = (text || "").toLowerCase();
  let best: ScenarioKey = "generique";
  let bestScore = 0;
  (Object.keys(KEYWORDS) as Exclude<ScenarioKey, "generique">[]).forEach((key) => {
    const s = KEYWORDS[key].reduce((acc, kw) => acc + (t.includes(kw) ? 1 : 0), 0);
    if (s > bestScore) { bestScore = s; best = key; }
  });
  return best;
}

const q = (a: number) => clamp(((a - 1) / 4) * 100);
const avg = (...xs: number[]) => xs.reduce((s, x) => s + x, 0) / xs.length;

const MANAGER_D = { Faible: -12, Moyen: 0, Fort: 10 } as const;
const TRAIN_D = { Aucun: -12, "Découverte": 0, "Formation pratique": 8, "Formation complète + support": 16 } as const;
const COMM_D = { Minimal: -10, Standard: 0, "Renforcé": 10 } as const;
const DEPLOY_D = { "Tout d'un coup": -6, "Progressif par équipe": 0, "Pilote puis généralisation": 4 } as const;

const riskFromScore = (n: number): RiskLevel => (n < 23 ? "Faible" : n < 38 ? "Modéré" : "Élevé");
const teamRisk = (s: number): RiskLevel => (s < 60 ? "Élevé" : s < 74 ? "Modéré" : "Faible");

export function buildAnalysis(input: AnalysisInput): Analysis {
  const key = input.scenario || detectScenario(input.description);
  const sc = SCENARIOS[key];
  const A = input.answers;

  const qs = Object.keys(A).map((k) => q(A[k]));
  const qAvg = qs.length ? avg(...qs) : 70;

  const mD = MANAGER_D[input.managerSupport];
  const tD = TRAIN_D[input.training];
  const cD = COMM_D[input.communication];
  const dD = DEPLOY_D[input.deployMode];

  const scores: Scores = {
    comprehension: clamp(avg(q(A.q1), q(A.q2))),
    confiance: clamp(q(A.q4)),
    formation: clamp(avg(q(A.q5), q(A.q6)) + tD),
    communication: clamp(avg(q(A.q2), q(A.q7)) + cD),
    soutien: clamp(q(A.q3) + mD),
    participation: clamp(q(A.q7)),
    simplicite: clamp(q(A.q8)),
    support: clamp(q(A.q9)),
    risque: 0,
  };

  const base = input.basePrep ?? sc.basePrep;
  const settingsBoost = (mD + tD + cD) * 0.18 + dD * 0.3;
  const preparation = clamp(base + (qAvg - 70) * 0.45 + settingsBoost);

  let pen = 0;
  if (scores.formation < 45) pen += 10;
  if (scores.soutien < 45) pen += 10;
  if (scores.support < 45) pen += 8;
  if (scores.communication < 45) pen += 6;
  if (scores.simplicite < 45) pen += 6;
  pen += input.deployMode === "Tout d'un coup" ? 8 : input.deployMode === "Pilote puis généralisation" ? -8 : -3;
  const riskScore = clamp(100 - preparation + pen);
  scores.risque = riskScore;
  const riskLevel = riskFromScore(riskScore);

  const teams: Team[] = TEAM_PROFILES.map((p) => {
    const score = clamp(preparation + p.offset);
    return {
      name: p.name, score,
      confiance: clamp(score - 3),
      formation: clamp(score - 6),
      risk: teamRisk(score),
      profil: p.profil, reco: p.reco, forces: p.forces, freins: p.freins,
      messages: p.messages, formationFormat: p.formationFormat,
      priorite: score < 60 ? "haute" : score < 74 ? "moyenne" : "normale",
      indicateurs: p.indicateurs,
    };
  });

  const teamsReady = teams.filter((t) => t.score >= 70).length;
  const trainingNeed = scores.formation < 65 ? "Élevé" : scores.formation < 80 ? "Modéré" : "Faible";
  const managerSupport = clamp(preparation - 4);
  const recommendation = riskLevel === "Élevé" ? "Pilote puis généralisation" : riskLevel === "Modéré" ? "Déploiement progressif" : "Déploiement possible";

  const radar: RadarPoint[] = [
    { axis: "Compréhension", value: scores.comprehension },
    { axis: "Confiance", value: scores.confiance },
    { axis: "Formation", value: scores.formation },
    { axis: "Communication", value: scores.communication },
    { axis: "Soutien managérial", value: scores.soutien },
    { axis: "Participation", value: scores.participation },
    { axis: "Support", value: scores.support },
  ];

  return {
    id: uid(),
    createdAt: new Date().toISOString(),
    title: input.name?.trim() || sc.title,
    subtitle: sc.subtitle,
    scenario: key,
    department: input.department?.trim() || "Direction de la transformation",
    changeType: input.changeType || sc.changeType,
    users: input.users || sc.users,
    preparation,
    riskLevel,
    riskScore,
    teamsReady,
    trainingNeed,
    managerSupport,
    recommendation,
    scores,
    radar,
    teams,
    risks: RISKS,
    levers: LEVERS,
    immediatePriority: IMMEDIATE_PRIORITY,
    pillars: PILLARS,
    beforeAfter: {
      preparation: [clamp(preparation - 14), clamp(preparation + 7)],
      risk: ["élevé", riskLevel === "Élevé" ? "modéré" : riskLevel.toLowerCase()],
      satisfaction: [clamp(preparation - 9), clamp(preparation + 9)],
      adoption: [clamp(preparation - 21), clamp(preparation + 4)],
    },
    roadmap: ROADMAP,
    forces: sc.forces,
    freins: sc.freins,
    mainReco: sc.mainReco,
    reportContext: sc.reportContext,
    hypothesisNote: `Estimations pédagogiques basées sur ${qs.length} réponses simulées (échelle 1–5) et les paramètres d'accompagnement choisis.`,
    successIndicators: SUCCESS_INDICATORS,
  };
}

export function makeSeed(key: ScenarioKey, over: Partial<Analysis> & { id: string }): Analysis {
  const sc = SCENARIOS[key];
  const base = buildAnalysis({
    name: sc.title, department: "Direction de la transformation", changeType: sc.changeType, users: sc.users,
    description: sc.title, targetDate: "", replaced: "", changeLevel: "Modéré", importance: "Élevée",
    scenario: key, answers: DEMO_PRESET[key],
    managerSupport: "Moyen", training: "Découverte", deployMode: "Progressif par équipe", communication: "Standard",
    basePrep: sc.basePrep,
  });
  return { ...base, ...over };
}
