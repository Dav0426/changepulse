import { Lightbulb, Gauge as GaugeIcon, TrendingUp } from "lucide-react";
import { Card, Badge, PageHeader, DemoNote } from "../components/ui";
import { PrepBars, TrendLine, C } from "../components/Charts";
import { INSIGHT_OF_WEEK, AVG_PREP, PROGRESSIVE_RATE, RISK_TREND, TEAMS_READIEST, TEAMS_SUPPORT, TOP_FREINS, TRAINING_IMPACT } from "../data/demo";

export default function Insights() {
  return (
    <div>
      <PageHeader title="Insights" subtitle="Une lecture transversale des évaluations simulées pour piloter la conduite du changement." />

      <Card className="mb-5 border-accent/30 bg-accent/5 p-5">
        <div className="mb-1 flex items-center gap-2 text-accent"><Lightbulb className="h-5 w-5" /><h3 className="font-bold text-ink">Insight de la semaine</h3><Badge tone="accent">Nouveau</Badge></div>
        <p className="text-sm leading-relaxed text-ink">{INSIGHT_OF_WEEK}</p>
      </Card>

      <div className="mb-4 grid gap-4 sm:grid-cols-2">
        <Card className="flex items-center justify-between p-5">
          <div><div className="text-sm text-muted">Score moyen de préparation</div><div className="mt-1 text-3xl font-extrabold text-ink">{AVG_PREP} %</div></div>
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent"><GaugeIcon className="h-5 w-5" /></span>
        </Card>
        <Card className="flex items-center justify-between p-5">
          <div><div className="text-sm text-muted">Taux recommandé de déploiement progressif</div><div className="mt-1 text-3xl font-extrabold text-ink">{PROGRESSIVE_RATE} %</div></div>
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-success/15 text-success"><TrendingUp className="h-5 w-5" /></span>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5"><h3 className="mb-3 font-bold text-ink">Évolution des risques</h3><TrendLine data={RISK_TREND} /></Card>
        <Card className="p-5"><h3 className="mb-3 font-bold text-ink">Freins les plus fréquents</h3><PrepBars data={TOP_FREINS} colored={false} color={C.danger} suffix=" %" max={30} /></Card>
        <Card className="p-5"><h3 className="mb-3 font-bold text-ink">Équipes les plus prêtes</h3><PrepBars data={TEAMS_READIEST} /></Card>
        <Card className="p-5"><h3 className="mb-3 font-bold text-ink">Équipes nécessitant le plus d'accompagnement</h3><PrepBars data={TEAMS_SUPPORT} /></Card>
        <Card className="p-5 lg:col-span-2">
          <h3 className="mb-1 font-bold text-ink">Impact estimé des actions de formation</h3>
          <p className="mb-3 text-xs text-muted">Niveau de préparation moyen selon la présence d'une formation pratique.</p>
          <div className="space-y-3">
            {TRAINING_IMPACT.map((t) => (
              <div key={t.name}>
                <div className="mb-1 flex items-center justify-between text-sm"><span className="text-ink">{t.name}</span><span className="font-semibold text-muted">{t.value} %</span></div>
                <div className="h-3 overflow-hidden rounded-full bg-surface2"><div className="h-full rounded-full" style={{ width: `${t.value}%`, background: t.value < 60 ? C.warning : C.success }} /></div>
              </div>
            ))}
            <p className="text-xs text-success">+24 points de préparation avec une formation pratique.</p>
          </div>
        </Card>
      </div>
      <DemoNote className="mt-6 text-center" />
    </div>
  );
}
