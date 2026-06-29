import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Wand2, Check, Sparkles, ClipboardList, ShieldAlert, Users, Map, Route } from "lucide-react";
import { Card, Button, Badge, Input, Textarea, Select, Field, Progress, DemoNote } from "../components/ui";
import { Icon } from "../components/Icon";
import { SCENARIO_LIST, SCENARIOS, QUESTIONS, SCALE, DEMO_PRESET, EXAMPLE_DESCRIPTION } from "../data/scenarios";
import { detectScenario, buildAnalysis } from "../lib/engine";
import { upsertProject } from "../lib/storage";
import { cn } from "../lib/utils";
import type { Answers, ScenarioKey } from "../lib/types";

const CHANGE_TYPES = ["Nouvel outil collaboratif", "Automatisation d'un processus", "Portail RH", "Assistant IA", "Outil CRM", "Outil de support interne", "Application mobile interne", "Autre"];
const GEN_STEPS = [
  { label: "Analyse des réponses", icon: ClipboardList },
  { label: "Évaluation des risques", icon: ShieldAlert },
  { label: "Identification des profils utilisateurs", icon: Users },
  { label: "Construction du plan d'accompagnement", icon: Map },
  { label: "Génération de la feuille de route", icon: Route },
];
const initAnswers = (): Answers => Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`q${i + 1}`, 3]));

export default function NewEvaluation() {
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [genStep, setGenStep] = useState(-1);

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("Ressources humaines");
  const [changeType, setChangeType] = useState(CHANGE_TYPES[2]);
  const [users, setUsers] = useState(280);
  const [description, setDescription] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [replaced, setReplaced] = useState("Demandes par e-mail");
  const [changeLevel, setChangeLevel] = useState("Modéré");
  const [importance, setImportance] = useState("Élevée");
  const [scenario, setScenario] = useState<ScenarioKey>("generique");
  const [answers, setAnswers] = useState<Answers>(initAnswers);
  const [managerSupport, setManagerSupport] = useState<"Faible" | "Moyen" | "Fort">("Moyen");
  const [training, setTraining] = useState<"Aucun" | "Découverte" | "Formation pratique" | "Formation complète + support">("Formation pratique");
  const [deployMode, setDeployMode] = useState<"Tout d'un coup" | "Progressif par équipe" | "Pilote puis généralisation">("Pilote puis généralisation");
  const [communication, setCommunication] = useState<"Minimal" | "Standard" | "Renforcé">("Standard");

  useEffect(() => { if (description.trim().length > 12) setScenario(detectScenario(description)); }, [description]);

  function loadExample() {
    setName("Portail RH"); setDepartment("Ressources humaines"); setChangeType("Portail RH");
    setUsers(315); setReplaced("Demandes de congés par e-mail"); setDescription(EXAMPLE_DESCRIPTION);
  }
  function fillDemo() { setAnswers({ ...DEMO_PRESET[scenario] }); }

  function generate() {
    setGenStep(0);
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      if (i >= GEN_STEPS.length) {
        clearInterval(timer);
        const a = buildAnalysis({ name, department, changeType, users, description, targetDate, replaced, changeLevel, importance, scenario, answers, managerSupport, training, deployMode, communication });
        upsertProject(a);
        setTimeout(() => nav(`/projet/${a.id}`), 450);
      } else setGenStep(i);
    }, 640);
  }

  if (genStep >= 0) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <Card className="w-full max-w-md p-8">
          <div className="mb-6 flex items-center gap-2 text-accent"><Sparkles className="h-5 w-5" /><h2 className="text-lg font-bold text-ink">Génération de l'analyse…</h2></div>
          <div className="space-y-3">
            {GEN_STEPS.map((g, i) => {
              const state = i < genStep ? "done" : i === genStep ? "active" : "todo";
              return (
                <motion.div key={g.label} animate={{ opacity: state === "todo" ? 0.4 : 1 }} className="flex items-center gap-3">
                  <span className={cn("grid h-9 w-9 place-items-center rounded-xl", state === "done" ? "bg-success/20 text-success" : state === "active" ? "bg-accent/20 text-accent" : "bg-surface2 text-muted")}>
                    {state === "done" ? <Check className="h-4 w-4" /> : <g.icon className={cn("h-4 w-4", state === "active" && "animate-pulse")} />}
                  </span>
                  <span className={cn("text-sm", state === "todo" ? "text-muted" : "text-ink")}>{g.label}</span>
                </motion.div>
              );
            })}
          </div>
          <Progress value={(genStep / GEN_STEPS.length) * 100} className="mt-6" />
        </Card>
      </div>
    );
  }

  const LABELS = ["Définir le projet", "Scénario de référence", "Préparation des équipes", "Paramètres"];

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">Nouvelle évaluation</h1>
        <p className="mt-1 text-sm text-muted">Définissez le projet, évaluez la préparation des équipes et générez un plan d'accompagnement.</p>
      </div>

      <div className="mb-6 flex items-center gap-2">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors", s <= step ? "bg-accent text-[#0a0a1f]" : "bg-surface2 text-muted")}>{s}</span>
            <span className={cn("hidden text-xs lg:block", s === step ? "font-semibold text-ink" : "text-muted")}>{LABELS[s - 1]}</span>
            {s < 4 && <span className={cn("h-px flex-1", s < step ? "bg-accent" : "bg-line")} />}
          </div>
        ))}
      </div>

      <Card className="p-6">
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-ink">Définir le projet de transformation</h2>
              <Button variant="secondary" size="sm" onClick={loadExample}><Wand2 className="h-4 w-4" /> Charger un exemple</Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nom du projet"><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex : Portail RH" /></Field>
              <Field label="Département principal"><Input value={department} onChange={(e) => setDepartment(e.target.value)} /></Field>
              <Field label="Type de changement"><Select value={changeType} onChange={(e) => setChangeType(e.target.value)}>{CHANGE_TYPES.map((t) => <option key={t}>{t}</option>)}</Select></Field>
              <Field label="Nombre d'utilisateurs concernés"><Input type="number" value={users} onChange={(e) => setUsers(+e.target.value)} /></Field>
              <Field label="Date cible de déploiement"><Input type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} /></Field>
              <Field label="Outil ou processus remplacé"><Input value={replaced} onChange={(e) => setReplaced(e.target.value)} /></Field>
              <Field label="Niveau de changement attendu"><Select value={changeLevel} onChange={(e) => setChangeLevel(e.target.value)}><option>Faible</option><option>Modéré</option><option>Important</option></Select></Field>
              <Field label="Importance stratégique"><Select value={importance} onChange={(e) => setImportance(e.target.value)}><option>Faible</option><option>Moyenne</option><option>Élevée</option><option>Critique</option></Select></Field>
            </div>
            <Field label="Description détaillée" hint="Le scénario de référence est détecté automatiquement.">
              <Textarea rows={5} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Décrivez le projet, les utilisateurs et le changement attendu…" />
            </Field>
            {description.trim().length > 12 && <Badge tone="accent"><Sparkles className="h-3 w-3" /> Scénario détecté : {SCENARIOS[scenario].title}</Badge>}
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="mb-1 font-bold text-ink">Choisir un scénario de référence</h2>
            <p className="mb-4 text-sm text-muted">Le scénario guide la simulation. Le scénario suggéré est pré-sélectionné.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {SCENARIO_LIST.map((s) => {
                const active = scenario === s.key;
                return (
                  <button key={s.key} onClick={() => setScenario(s.key)} className={cn("rounded-2xl border p-4 text-left transition-all focus-ring", active ? "border-accent bg-accent/10 shadow-glow" : "border-line bg-surface hover:border-accent/40")}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className={cn("grid h-10 w-10 place-items-center rounded-xl", active ? "bg-accent/20 text-accent" : "bg-surface2 text-muted")}><Icon name={s.icon} className="h-5 w-5" /></span>
                      {active && <Check className="h-5 w-5 text-accent" />}
                    </div>
                    <h3 className="font-semibold text-ink">{s.title}</h3>
                    <p className="mt-1 text-xs text-muted">~{s.users} utilisateurs · complexité {s.complexity}</p>
                    <div className="mt-3"><Badge tone="orange">Accompagnement {s.accompaniment}</Badge></div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-bold text-ink">Évaluer la préparation des équipes</h2>
              <Button variant="secondary" size="sm" onClick={fillDemo}><Wand2 className="h-4 w-4" /> Remplir avec un scénario de démonstration</Button>
            </div>
            <p className="text-sm text-muted">De « Pas du tout » à « Totalement ». Vos réponses modifient réellement les scores.</p>
            <div className="space-y-3">
              {QUESTIONS.map((qq, i) => {
                const key = `q${i + 1}`;
                return (
                  <div key={key} className="rounded-xl border border-line bg-surface2/30 p-3">
                    <div className="mb-2 text-sm font-medium text-ink">{i + 1}. {qq}</div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {SCALE.map((lab, v) => {
                        const val = v + 1; const on = answers[key] === val;
                        return (
                          <button key={val} onClick={() => setAnswers((a) => ({ ...a, [key]: val }))}
                            className={cn("rounded-lg border px-1 py-2 text-center text-[11px] leading-tight transition-all focus-ring", on ? "border-accent bg-accent/15 text-ink font-semibold" : "border-line text-muted hover:text-ink")}>{lab}</button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5">
            <h2 className="font-bold text-ink">Paramètres complémentaires</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Niveau de soutien des managers"><Select value={managerSupport} onChange={(e) => setManagerSupport(e.target.value as never)}><option>Faible</option><option>Moyen</option><option>Fort</option></Select></Field>
              <Field label="Niveau de formation prévu"><Select value={training} onChange={(e) => setTraining(e.target.value as never)}><option>Aucun</option><option>Découverte</option><option>Formation pratique</option><option>Formation complète + support</option></Select></Field>
              <Field label="Mode de déploiement"><Select value={deployMode} onChange={(e) => setDeployMode(e.target.value as never)}><option>Tout d'un coup</option><option>Progressif par équipe</option><option>Pilote puis généralisation</option></Select></Field>
              <Field label="Niveau de communication"><Select value={communication} onChange={(e) => setCommunication(e.target.value as never)}><option>Minimal</option><option>Standard</option><option>Renforcé</option></Select></Field>
            </div>
            <DemoNote />
          </div>
        )}

        <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
          <Button variant="ghost" onClick={() => (step > 1 ? setStep(step - 1) : nav("/"))}><ArrowLeft className="h-4 w-4" /> {step > 1 ? "Précédent" : "Annuler"}</Button>
          {step < 4 ? (
            <Button variant="primary" onClick={() => setStep(step + 1)}>Continuer <ArrowRight className="h-4 w-4" /></Button>
          ) : (
            <Button variant="primary" onClick={generate}><Sparkles className="h-4 w-4" /> Générer l'analyse ChangePulse</Button>
          )}
        </div>
      </Card>
    </div>
  );
}
