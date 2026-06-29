import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, TriangleAlert, CheckCircle2, Circle, Activity } from "lucide-react";
import { Card, Button, Badge, DemoNote } from "../components/ui";
import { Icon } from "../components/Icon";
import { PrepBars } from "../components/Charts";
import { KPIS, SIGNAL, PREP_BY_TEAM, RECENT_PROJECTS, PRIORITY_ACTIONS } from "../data/demo";

const statusTone = (s: string) => (s === "Déploiement possible" ? "success" : s === "À piloter" ? "accent" : s === "Risque élevé" ? "danger" : "warning");

export default function Overview() {
  const nav = useNavigate();
  const [done, setDone] = useState<Set<number>>(new Set());

  return (
    <div className="space-y-6">
      <Card className="relative overflow-hidden p-7 md:p-9">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-orange/10 blur-3xl" />
        <div className="relative max-w-2xl">
          <Badge tone="accent"><Activity className="h-3 w-3" /> Digital Change Readiness Studio</Badge>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink md:text-4xl">Réussir le changement, pas seulement déployer l'outil</h1>
          <p className="mt-3 text-muted">Mesurez la préparation des équipes, identifiez les risques d'adoption et construisez un accompagnement concret pour vos projets numériques.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="primary" size="lg" onClick={() => nav("/nouvelle")}>Évaluer un nouveau projet <ArrowRight className="h-4 w-4" /></Button>
            <Button variant="secondary" size="lg" onClick={() => nav("/demos")}>Explorer les démonstrations</Button>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((k) => (
          <Card key={k.key} className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">{k.label}</span>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/15 text-accent"><Icon name={k.icon} className="h-4 w-4" /></span>
            </div>
            <div className="mt-2 text-3xl font-extrabold text-ink">{k.value}</div>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="border-warning/30 bg-warning/5 p-5 lg:col-span-2">
          <div className="mb-2 flex items-center gap-2 text-warning"><TriangleAlert className="h-5 w-5" /><h3 className="font-bold">Signal d'attention</h3></div>
          <h4 className="font-semibold text-ink">{SIGNAL.title}</h4>
          <p className="mt-1 text-sm text-muted">{SIGNAL.text}</p>
          <Button variant="secondary" size="sm" className="mt-4" onClick={() => nav(`/projet/${SIGNAL.target}`)}>Voir le projet <ArrowRight className="h-4 w-4" /></Button>
        </Card>
        <Card className="p-5 lg:col-span-3">
          <h3 className="mb-3 font-bold text-ink">Préparation au changement par équipe</h3>
          <PrepBars data={PREP_BY_TEAM} />
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="p-5 lg:col-span-3">
          <h3 className="mb-3 font-bold text-ink">Projets récents</h3>
          <div className="space-y-2">
            {RECENT_PROJECTS.map((p) => (
              <button key={p.id} onClick={() => nav(`/projet/${p.id}`)} className="flex w-full items-center justify-between gap-3 rounded-xl border border-line bg-surface2/30 px-4 py-3 text-left transition-all hover:border-accent/40 focus-ring">
                <div>
                  <div className="font-medium text-ink">{p.name}</div>
                  <div className="text-xs text-muted">Préparation {p.prep} %</div>
                </div>
                <div className="flex items-center gap-2"><Badge tone={statusTone(p.status) as never}>{p.status}</Badge><ArrowRight className="h-4 w-4 text-muted" /></div>
              </button>
            ))}
          </div>
        </Card>
        <Card className="p-5 lg:col-span-2">
          <h3 className="mb-3 font-bold text-ink">Actions prioritaires</h3>
          <div className="space-y-2">
            {PRIORITY_ACTIONS.map((a, i) => {
              const checked = done.has(i);
              return (
                <button key={i} onClick={() => setDone((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; })}
                  className="flex w-full items-start gap-2.5 rounded-xl px-2 py-2 text-left text-sm transition-colors hover:bg-surface2/40 focus-ring">
                  {checked ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted" />}
                  <span className={checked ? "text-muted line-through" : "text-ink"}>{a}</span>
                </button>
              );
            })}
          </div>
        </Card>
      </div>

      <DemoNote className="text-center" />
    </div>
  );
}
