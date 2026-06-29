import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Save, Copy, Download, Plus, Gauge as GaugeIcon, ShieldAlert, Users, GraduationCap,
  UserCheck, Rocket, Lightbulb, Printer, CheckCircle2, ThumbsUp, ThumbsDown, Zap, Flag, Target,
} from "lucide-react";
import { Card, Button, Badge, Tabs, TabsList, TabTrigger, TabPanel, DemoNote } from "../components/ui";
import { Gauge, RadarBlock } from "../components/Charts";
import { TeamsView } from "../components/TeamsView";
import { RiskMatrix } from "../components/RiskMatrix";
import { AccompanimentImpact } from "../components/AccompanimentImpact";
import { Roadmap } from "../components/Roadmap";
import { Icon } from "../components/Icon";
import { getProject, upsertProject } from "../lib/storage";
import { uid, formatDate } from "../lib/utils";
import type { Analysis } from "../lib/types";

const prepLabel = (n: number) => (n < 60 ? "fragile" : n < 75 ? "moyenne" : "élevée");

export default function Result() {
  const { id } = useParams();
  const nav = useNavigate();
  const [e] = useState<Analysis | undefined>(() => (id ? getProject(id) : undefined));
  const [tab, setTab] = useState("synthese");
  const [toast, setToast] = useState("");

  if (!e) {
    return (
      <Card className="grid place-items-center p-16 text-center">
        <p className="text-muted">Projet introuvable.</p>
        <Button variant="primary" className="mt-4" onClick={() => nav("/nouvelle")}>Lancer une évaluation</Button>
      </Card>
    );
  }

  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(""), 2200); };
  const save = () => { upsertProject(e); flash("Projet enregistré ✓"); };
  const duplicate = () => {
    const copy: Analysis = { ...e, id: uid(), title: `${e.title} (copie)`, createdAt: new Date().toISOString() };
    upsertProject(copy);
    nav(`/projet/${copy.id}`);
  };

  const synth = [
    { label: "Préparation globale", value: `${e.preparation} %`, icon: GaugeIcon, tone: e.preparation < 60 ? "danger" : e.preparation < 75 ? "warning" : "success" },
    { label: "Risque d'adoption", value: e.riskLevel, icon: ShieldAlert, tone: e.riskLevel === "Élevé" ? "danger" : e.riskLevel === "Modéré" ? "warning" : "success" },
    { label: "Équipes prêtes", value: `${e.teamsReady} / ${e.teams.length}`, icon: Users, tone: "accent" },
    { label: "Besoin de formation", value: e.trainingNeed, icon: GraduationCap, tone: e.trainingNeed === "Élevé" ? "warning" : "accent" },
    { label: "Soutien managérial", value: `${e.managerSupport} %`, icon: UserCheck, tone: "accent" },
    { label: "Recommandation", value: e.recommendation, icon: Rocket, tone: "orange" },
  ] as const;

  return (
    <div className="space-y-6">
      {toast && <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-success/40 bg-success/15 px-4 py-2.5 text-sm font-medium text-success shadow-card animate-in">{toast}</div>}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-xs font-medium uppercase tracking-wide text-accent">Évaluation terminée</div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink md:text-3xl">{e.title}</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted">{e.subtitle}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge tone={e.preparation < 60 ? "danger" : "accent"}>Préparation {prepLabel(e.preparation)}</Badge>
            {e.trainingNeed === "Élevé" && <Badge tone="warning">Formation prioritaire</Badge>}
            <Badge tone="orange">{e.recommendation} recommandé</Badge>
            <Badge>{e.department}</Badge>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" size="sm" onClick={() => setTab("rapport")}><Download className="h-4 w-4" /> Exporter le rapport</Button>
          <Button variant="secondary" size="sm" onClick={save}><Save className="h-4 w-4" /> Enregistrer</Button>
          <Button variant="secondary" size="sm" onClick={duplicate}><Copy className="h-4 w-4" /> Dupliquer</Button>
          <Button variant="outline" size="sm" onClick={() => nav("/nouvelle")}><Plus className="h-4 w-4" /> Nouvelle</Button>
        </div>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabTrigger value="synthese">Synthèse</TabTrigger>
          <TabTrigger value="equipes">Équipes</TabTrigger>
          <TabTrigger value="risques">Risques et leviers</TabTrigger>
          <TabTrigger value="plan">Plan d'accompagnement</TabTrigger>
          <TabTrigger value="roadmap">Feuille de route</TabTrigger>
          <TabTrigger value="rapport">Rapport</TabTrigger>
        </TabsList>

        <div className="mt-5">
          <TabPanel value="synthese">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {synth.map((c) => (
                <Card key={c.label} className="p-5">
                  <div className="flex items-center justify-between"><span className="text-sm text-muted">{c.label}</span><c.icon className={`h-4 w-4 text-${c.tone}`} /></div>
                  <div className="mt-2 text-2xl font-extrabold text-ink">{c.value}</div>
                </Card>
              ))}
            </div>

            <Card className="mt-4 border-accent/30 bg-accent/5 p-5">
              <div className="mb-1 flex items-center gap-2 text-accent"><Lightbulb className="h-5 w-5" /><h3 className="font-bold text-ink">Recommandation principale</h3></div>
              <p className="text-sm leading-relaxed text-muted">{e.mainReco}</p>
            </Card>

            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <Card className="p-5">
                <h3 className="mb-1 font-bold text-ink">Niveau global de préparation</h3>
                <p className="mb-2 text-xs text-muted">{e.hypothesisNote}</p>
                <Gauge value={e.preparation} />
              </Card>
              <Card className="p-5">
                <h3 className="mb-3 font-bold text-ink">Dimensions de la préparation</h3>
                <RadarBlock data={e.radar} />
              </Card>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <Card className="border-success/20 p-5">
                <div className="mb-2 flex items-center gap-2 text-success"><ThumbsUp className="h-5 w-5" /><h3 className="font-bold text-ink">Ce qui favorise l'adoption</h3></div>
                <ul className="space-y-1.5">{e.forces.map((f) => <li key={f} className="flex gap-2 text-sm text-muted"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />{f}</li>)}</ul>
              </Card>
              <Card className="border-danger/20 p-5">
                <div className="mb-2 flex items-center gap-2 text-danger"><ThumbsDown className="h-5 w-5" /><h3 className="font-bold text-ink">Ce qui peut freiner l'adoption</h3></div>
                <ul className="space-y-1.5">{e.freins.map((f) => <li key={f} className="flex gap-2 text-sm text-muted"><span className="mt-0.5 text-danger">!</span>{f}</li>)}</ul>
              </Card>
            </div>
            <DemoNote className="mt-4 text-center" />
          </TabPanel>

          <TabPanel value="equipes"><TeamsView teams={e.teams} /></TabPanel>

          <TabPanel value="risques">
            <h3 className="mb-3 font-bold text-ink">Matrice des risques d'adoption</h3>
            <RiskMatrix risks={e.risks} />
            <Card className="mt-4 border-orange/30 bg-orange/5 p-5">
              <div className="mb-1 flex items-center gap-2 text-orange"><Flag className="h-5 w-5" /><h3 className="font-bold text-ink">Priorité immédiate</h3></div>
              <p className="text-sm text-muted">{e.immediatePriority}</p>
            </Card>
            <h3 className="mb-3 mt-6 font-bold text-ink">Leviers d'adoption</h3>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {e.levers.map((l) => <span key={l} className="flex items-center gap-2 rounded-xl border border-line bg-surface2/30 px-3 py-2.5 text-sm text-muted"><Zap className="h-4 w-4 text-accent" />{l}</span>)}
            </div>
          </TabPanel>

          <TabPanel value="plan">
            <h3 className="mb-3 font-bold text-ink">Plan d'accompagnement en 4 piliers</h3>
            <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {e.pillars.map((p) => (
                <Card key={p.key} className="p-5">
                  <div className="mb-3 flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/15 text-accent"><Icon name={p.icon} className="h-5 w-5" /></span><h4 className="font-bold text-ink">{p.title}</h4></div>
                  <ul className="space-y-1.5">{p.items.map((it) => <li key={it} className="flex gap-2 text-sm text-muted"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />{it}</li>)}</ul>
                </Card>
              ))}
            </div>
            <h3 className="mb-4 font-bold text-ink">Impact de l'accompagnement</h3>
            <AccompanimentImpact ba={e.beforeAfter} />
          </TabPanel>

          <TabPanel value="roadmap">
            <h3 className="mb-4 font-bold text-ink">Feuille de route 30 / 60 / 90 jours</h3>
            <Roadmap phases={e.roadmap} />
            <Card className="mt-4 p-5">
              <div className="mb-3 flex items-center gap-2"><Target className="h-5 w-5 text-accent" /><h3 className="font-bold text-ink">Indicateurs de succès</h3></div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {e.successIndicators.map((s) => <span key={s} className="flex items-center gap-2 rounded-xl border border-line bg-surface2/30 px-3 py-2 text-sm text-muted"><CheckCircle2 className="h-4 w-4 text-success" />{s}</span>)}
              </div>
            </Card>
          </TabPanel>

          <TabPanel value="rapport">
            <div className="mb-4 flex justify-end"><Button variant="primary" size="sm" onClick={() => window.print()}><Printer className="h-4 w-4" /> Imprimer / Exporter en PDF</Button></div>
            <Card className="p-0">
              <div id="print-report" className="space-y-6 p-7 md:p-10">
                <header className="border-b border-line pb-4">
                  <div className="flex items-center gap-2 text-accent"><Icon name={SCEN_ICON(e)} className="h-4 w-4" /><span className="text-xs font-semibold uppercase tracking-widest">ChangePulse · Digital Change Readiness Studio</span></div>
                  <h2 className="mt-2 text-2xl font-extrabold text-ink">Rapport de préparation au changement digital</h2>
                  <p className="text-sm text-muted">{e.title} · {e.department} · {formatDate(e.createdAt)}</p>
                </header>
                <Section title="Contexte du projet">{e.reportContext}</Section>
                <Section title="Équipes concernées">{e.teams.map((t) => t.name).join(", ")} — {e.users} utilisateurs concernés.</Section>
                <div>
                  <H3>Résultats de l'évaluation</H3>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {synth.map((c) => <div key={c.label} className="rounded-xl border border-line bg-surface2/40 p-3"><div className="text-lg font-extrabold text-ink">{c.value}</div><div className="text-xs text-muted">{c.label}</div></div>)}
                  </div>
                  <p className="mt-2 text-xs text-muted">{e.hypothesisNote}</p>
                </div>
                <List title="Forces identifiées" items={e.forces} />
                <List title="Risques d'adoption" items={e.risks.slice(0, 5).map((r) => `${r.title} — ${r.action}`)} />
                <Section title="Recommandations">{e.mainReco}</Section>
                <div>
                  <H3>Plan d'accompagnement</H3>
                  <ul className="space-y-1 text-sm text-muted">{e.pillars.map((p) => <li key={p.key}><b className="text-ink">{p.title} :</b> {p.items.slice(0, 3).join(", ")}…</li>)}</ul>
                </div>
                <div>
                  <H3>Feuille de route</H3>
                  <ul className="space-y-1.5 text-sm text-muted">{e.roadmap.map((p) => <li key={p.range}><b className="text-ink">{p.range} :</b> {p.goal} — {p.actions.slice(0, 2).join(", ")}…</li>)}</ul>
                </div>
                <List title="Indicateurs de suivi" items={e.successIndicators} />
                <Section title="Limites du mode démonstration">Les scores sont des estimations pédagogiques basées sur des réponses simulées et ne constituent pas une évaluation RH réelle ni une mesure de performance individuelle.</Section>
                <Section title="Prochaines étapes">Partager les résultats avec les équipes, lancer le pilote, recueillir les retours et ajuster le dispositif avant la généralisation.</Section>
              </div>
            </Card>
          </TabPanel>
        </div>
      </Tabs>
    </div>
  );
}

function SCEN_ICON(e: Analysis) {
  return { rh: "UserCog", crm: "Briefcase", ia: "Bot", materiel: "Laptop", collab: "Users2", generique: "Workflow" }[e.scenario];
}
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <div><H3>{title}</H3><p className="text-sm leading-relaxed text-muted">{children}</p></div>;
}
function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-1.5 text-sm font-bold uppercase tracking-wide text-accent">{children}</h3>;
}
function List({ title, items }: { title: string; items: string[] }) {
  return <div><H3>{title}</H3><ul className="space-y-1 text-sm text-muted">{items.map((i) => <li key={i} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />{i}</li>)}</ul></div>;
}
