import { useEffect, useState } from "react";
import { motion, animate } from "framer-motion";
import { Sparkles, ArrowRight, Check, TrendingUp, TrendingDown } from "lucide-react";
import type { BeforeAfter } from "../lib/types";
import { Button } from "./ui";
import { BEFORE_LIST, AFTER_LIST } from "../data/content";
import { cn } from "../lib/utils";

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [d, setD] = useState(value);
  useEffect(() => {
    const c = animate(d, value, { duration: 0.9, ease: "easeOut", onUpdate: (v) => setD(v) });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <>{Math.round(d)}{suffix}</>;
}

export function AccompanimentImpact({ ba }: { ba: BeforeAfter }) {
  const [on, setOn] = useState(false);
  const nums = [
    { label: "Préparation", b: ba.preparation[0], a: ba.preparation[1], suffix: " %", up: true },
    { label: "Satisfaction prévue", b: ba.satisfaction[0], a: ba.satisfaction[1], suffix: " %", up: true },
    { label: "Adoption estimée", b: ba.adoption[0], a: ba.adoption[1], suffix: " %", up: true },
  ];

  return (
    <div>
      <div className="mb-5 flex justify-center">
        <Button variant="primary" size="lg" onClick={() => setOn((v) => !v)} className="group">
          <Sparkles className="h-5 w-5" /> {on ? "Revenir avant accompagnement" : "Visualiser l'impact de l'accompagnement"}
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {nums.map((c) => (
          <div key={c.label} className={cn("rounded-2xl border p-4 transition-colors", on ? "border-success/40 bg-success/5" : "border-line bg-surface")}>
            <div className="text-xs text-muted">{c.label}</div>
            <div className={cn("mt-1 text-2xl font-extrabold", on ? "text-success" : "text-ink")}><AnimatedNumber value={on ? c.a : c.b} suffix={c.suffix} /></div>
            {on && <div className="mt-1 flex items-center gap-1 text-xs text-success"><TrendingUp className="h-3 w-3" /> +{c.a - c.b}</div>}
          </div>
        ))}
        <div className={cn("rounded-2xl border p-4 transition-colors", on ? "border-success/40 bg-success/5" : "border-line bg-surface")}>
          <div className="text-xs text-muted">Risque</div>
          <motion.div key={on ? "a" : "b"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={cn("mt-1 text-2xl font-extrabold capitalize", on ? "text-success" : "text-danger")}>{on ? ba.risk[1] : ba.risk[0]}</motion.div>
          {on && <div className="mt-1 flex items-center gap-1 text-xs text-success"><TrendingDown className="h-3 w-3" /> réduit</div>}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-5">
          <div className="mb-3 flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-danger" /><h3 className="font-bold text-ink">Avant accompagnement</h3></div>
          <ul className="space-y-2.5">
            {BEFORE_LIST.map((s) => (
              <li key={s} className={cn("flex items-center gap-3 rounded-xl border border-danger/30 bg-danger/5 px-3 py-2.5 text-sm transition-all", on && "opacity-40 line-through")}>
                <span className="h-2 w-2 shrink-0 rounded-full bg-danger" /><span className="text-ink">{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={cn("rounded-2xl border p-5 transition-all", on ? "border-success/40 bg-success/5" : "border-line bg-surface")}>
          <div className="mb-3 flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-success" /><h3 className="font-bold text-ink">Après accompagnement</h3></div>
          {!on && <p className="mb-3 text-xs text-muted">Cliquez pour visualiser l'impact d'un accompagnement structuré.</p>}
          <ul className="space-y-2.5">
            {AFTER_LIST.map((s, i) => (
              <motion.li key={s} initial={false} animate={on ? { opacity: 1, x: 0 } : { opacity: 0.35, x: -4 }} transition={{ delay: on ? i * 0.07 : 0 }}
                className="flex items-center gap-3 rounded-xl border border-success/20 bg-success/5 px-3 py-2.5 text-sm">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success/20 text-success"><Check className="h-3 w-3" /></span>
                <span className="text-ink">{s}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-4 rounded-2xl border border-line bg-surface2/30 p-4 text-center text-sm text-muted">
        L'outil seul ne garantit pas l'adoption : ce sont la clarté, la formation, le support et l'implication des équipes qui font la différence.
      </p>
    </div>
  );
}
