import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Copy, Trash2, Download, ArrowRight, FolderKanban, Plus } from "lucide-react";
import { Card, Button, Badge, Input, Select, PageHeader } from "../components/ui";
import { loadProjects, deleteProject, upsertProject } from "../lib/storage";
import { uid, formatDate, download } from "../lib/utils";
import type { Analysis } from "../lib/types";

const riskTone = (r: string) => (r === "Faible" ? "success" : r === "Modéré" ? "warning" : "danger");

export default function Projects() {
  const nav = useNavigate();
  const [list, setList] = useState<Analysis[]>(() => loadProjects());
  const [q, setQ] = useState("");
  const [prep, setPrep] = useState("all");
  const [type, setType] = useState("all");
  const [risk, setRisk] = useState("all");
  const [sort, setSort] = useState("recent");

  const types = useMemo(() => Array.from(new Set(list.map((p) => p.changeType))).filter(Boolean), [list]);

  const filtered = useMemo(() => {
    let r = list.filter((p) => {
      const mq = (p.title + p.department).toLowerCase().includes(q.toLowerCase());
      const mp = prep === "all" || (prep === "low" ? p.preparation < 65 : prep === "mid" ? p.preparation >= 65 && p.preparation < 78 : p.preparation >= 78);
      const mt = type === "all" || p.changeType === type;
      const mr = risk === "all" || p.riskLevel === risk;
      return mq && mp && mt && mr;
    });
    r = [...r].sort((x, y) => (sort === "prep" ? y.preparation - x.preparation : +new Date(y.createdAt) - +new Date(x.createdAt)));
    return r;
  }, [list, q, prep, type, risk, sort]);

  const remove = (id: string) => setList(deleteProject(id));
  const duplicate = (p: Analysis) => setList(upsertProject({ ...p, id: uid(), title: `${p.title} (copie)`, createdAt: new Date().toISOString() }));
  const exportOne = (p: Analysis) => download(`${p.title.replace(/\s+/g, "-").toLowerCase()}.json`, JSON.stringify(p, null, 2));

  return (
    <div>
      <PageHeader title="Mes projets" subtitle="Retrouvez, ouvrez et gérez vos évaluations (stockées localement)."
        action={<Button variant="primary" onClick={() => nav("/nouvelle")}><Plus className="h-4 w-4" /> Nouveau projet</Button>} />

      <Card className="mb-5 p-4">
        <div className="grid gap-3 md:grid-cols-5">
          <div className="relative md:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher…" className="pl-9" />
          </div>
          <Select value={prep} onChange={(e) => setPrep(e.target.value)}>
            <option value="all">Toute préparation</option><option value="low">Faible (&lt; 65 %)</option><option value="mid">Moyenne (65–77 %)</option><option value="high">Élevée (≥ 78 %)</option>
          </Select>
          <Select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="all">Tous les types</option>{types.map((t) => <option key={t} value={t}>{t}</option>)}
          </Select>
          <Select value={risk} onChange={(e) => setRisk(e.target.value)}>
            <option value="all">Tous les risques</option><option value="Faible">Faible</option><option value="Modéré">Modéré</option><option value="Élevé">Élevé</option>
          </Select>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-muted">{filtered.length} projet(s)</span>
          <Select value={sort} onChange={(e) => setSort(e.target.value)} className="h-9 w-auto"><option value="recent">Plus récents</option><option value="prep">Préparation décroissante</option></Select>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <Card className="grid place-items-center p-16 text-center"><FolderKanban className="mb-3 h-10 w-10 text-muted/50" /><p className="text-muted">Aucun projet ne correspond à votre recherche.</p></Card>
      ) : (
        <div className="grid gap-3">
          {filtered.map((p) => (
            <Card key={p.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
              <button onClick={() => nav(`/projet/${p.id}`)} className="min-w-0 flex-1 rounded-lg text-left focus-ring">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="truncate font-semibold text-ink">{p.title}</h4>
                  <Badge tone="accent">{p.preparation}% prêt</Badge>
                  <Badge tone={riskTone(p.riskLevel) as never}>Risque {p.riskLevel.toLowerCase()}</Badge>
                </div>
                <div className="mt-0.5 text-xs text-muted">{p.department} · {p.changeType} · {formatDate(p.createdAt)} · {p.teamsReady}/{p.teams.length} équipes prêtes</div>
              </button>
              <div className="flex items-center gap-1.5">
                <Button variant="ghost" size="sm" onClick={() => exportOne(p)} title="Exporter en JSON"><Download className="h-4 w-4" /></Button>
                <Button variant="ghost" size="sm" onClick={() => duplicate(p)} title="Dupliquer"><Copy className="h-4 w-4" /></Button>
                <Button variant="ghost" size="sm" onClick={() => remove(p.id)} title="Supprimer" className="hover:text-danger"><Trash2 className="h-4 w-4" /></Button>
                <Button variant="secondary" size="sm" onClick={() => nav(`/projet/${p.id}`)}>Ouvrir <ArrowRight className="h-3.5 w-3.5" /></Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
