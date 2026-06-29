import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users, ArrowRight } from "lucide-react";
import { Card, Button, Select, PageHeader, Badge, DemoNote } from "../components/ui";
import { TeamsView } from "../components/TeamsView";
import { loadProjects } from "../lib/storage";

export default function Teams() {
  const nav = useNavigate();
  const list = useMemo(() => loadProjects(), []);
  const [id, setId] = useState(list[0]?.id ?? "");
  const current = list.find((p) => p.id === id) ?? list[0];

  if (!current) {
    return (
      <Card className="grid place-items-center p-16 text-center">
        <Users className="mb-3 h-10 w-10 text-muted/50" />
        <p className="text-muted">Aucun projet à analyser pour le moment.</p>
        <Button variant="primary" className="mt-4" onClick={() => nav("/nouvelle")}>Créer une évaluation</Button>
      </Card>
    );
  }

  return (
    <div>
      <PageHeader title="Équipes" subtitle="Analysez la préparation de chaque équipe et ouvrez le détail pour un accompagnement ciblé."
        action={
          <div className="flex items-center gap-2">
            <Select value={id} onChange={(e) => setId(e.target.value)} className="w-auto min-w-[180px]">{list.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}</Select>
            <Button variant="secondary" size="sm" onClick={() => nav(`/projet/${current.id}`)}>Ouvrir <ArrowRight className="h-4 w-4" /></Button>
          </div>
        } />
      <Card className="mb-5 flex flex-wrap items-center justify-between gap-3 border-accent/30 bg-accent/5 p-4">
        <div><div className="text-sm text-muted">Projet</div><div className="font-semibold text-ink">{current.title}</div></div>
        <Badge tone="accent">{current.teamsReady}/{current.teams.length} équipes prêtes</Badge>
      </Card>
      <TeamsView teams={current.teams} />
      <DemoNote className="mt-6 text-center" />
    </div>
  );
}
