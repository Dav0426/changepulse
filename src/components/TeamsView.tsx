import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ThumbsUp, AlertTriangle, MessageSquare, GraduationCap, Flag, Target } from "lucide-react";
import type { Team } from "../lib/types";
import { Card, Badge } from "./ui";
import { PrepBars } from "./Charts";
import { cn } from "../lib/utils";

const heat = (s: number) => (s >= 74 ? "border-success/40 bg-success/10" : s >= 60 ? "border-warning/40 bg-warning/10" : "border-danger/40 bg-danger/10");
const dot = (s: number) => (s >= 74 ? "bg-success" : s >= 60 ? "bg-warning" : "bg-danger");
const riskTone = (r: string) => (r === "Faible" ? "success" : r === "Modéré" ? "warning" : "danger");

export function TeamsView({ teams }: { teams: Team[] }) {
  const [sel, setSel] = useState<Team | null>(null);

  return (
    <div className="space-y-5">
      <Card className="p-5">
        <h3 className="mb-3 font-bold text-ink">Préparation par équipe</h3>
        <PrepBars data={teams.map((t) => ({ label: t.name, value: t.score }))} />
      </Card>

      <div>
        <h3 className="mb-3 font-bold text-ink">Carte de chaleur — cliquez pour le détail</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {teams.map((t) => (
            <button key={t.name} onClick={() => setSel(t)} className={cn("rounded-2xl border p-4 text-left transition-all hover:brightness-110 focus-ring", heat(t.score))}>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-semibold text-ink"><span className={cn("h-2.5 w-2.5 rounded-full", dot(t.score))} />{t.name}</span>
                <span className="text-xl font-extrabold text-ink">{t.score}%</span>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Badge tone="default">{t.profil}</Badge>
                <Badge tone={riskTone(t.risk) as never}>Risque {t.risk.toLowerCase()}</Badge>
              </div>
              <p className="mt-2 text-xs text-muted">{t.reco}</p>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {sel && (
          <motion.div className="fixed inset-0 z-50 flex justify-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSel(null)} />
            <motion.aside initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 60, opacity: 0 }} transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="relative h-full w-full max-w-md overflow-y-auto border-l border-line bg-surface p-6">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-ink">{sel.name}</h3>
                  <div className="mt-1 flex items-center gap-2">
                    <Badge tone="accent">Préparation {sel.score}%</Badge>
                    <Badge tone={riskTone(sel.risk) as never}>Risque {sel.risk.toLowerCase()}</Badge>
                    <Badge tone={sel.priorite === "haute" ? "danger" : sel.priorite === "moyenne" ? "warning" : "default"}><Flag className="h-3 w-3" /> {sel.priorite}</Badge>
                  </div>
                </div>
                <button onClick={() => setSel(null)} className="grid h-9 w-9 place-items-center rounded-xl text-muted hover:bg-surface2/60 hover:text-ink"><X className="h-5 w-5" /></button>
              </div>

              <Section icon={ThumbsUp} title="Points forts" tone="text-success" items={sel.forces} />
              <Section icon={AlertTriangle} title="Freins" tone="text-danger" items={sel.freins} />
              <Section icon={MessageSquare} title="Messages de communication recommandés" tone="text-accent" items={sel.messages} />
              <div className="mt-4 rounded-xl border border-line bg-surface2/40 p-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-ink"><GraduationCap className="h-4 w-4 text-orange" /> Format de formation conseillé</div>
                <p className="mt-1 text-sm text-muted">{sel.formationFormat}</p>
              </div>
              <Section icon={Target} title="Indicateurs à suivre" tone="text-accent" items={sel.indicateurs} />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Section({ icon: I, title, tone, items }: { icon: any; title: string; tone: string; items: string[] }) {
  return (
    <div className="mt-4">
      <div className={cn("mb-1.5 flex items-center gap-2 text-sm font-semibold", tone)}><I className="h-4 w-4" /> {title}</div>
      <ul className="space-y-1">{items.map((it) => <li key={it} className="flex gap-2 text-sm text-muted"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted" />{it}</li>)}</ul>
    </div>
  );
}
