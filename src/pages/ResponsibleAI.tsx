import { HeartHandshake, Eye, Users, GraduationCap, Clock, RefreshCw, XCircle } from "lucide-react";
import { Card, PageHeader } from "../components/ui";

const PRINCIPLES = [
  { icon: Eye, title: "Transparence", text: "Expliquer clairement pourquoi le changement est lancé et ce qu'il apporte aux équipes." },
  { icon: Users, title: "Participation", text: "Associer les utilisateurs tôt afin d'adapter la solution à leur réalité de terrain." },
  { icon: GraduationCap, title: "Formation adaptée", text: "Proposer des formats simples, pratiques et adaptés aux différents profils." },
  { icon: Clock, title: "Respect du rythme des équipes", text: "Éviter de déployer un changement sans support ni temps d'apprentissage." },
  { icon: RefreshCw, title: "Amélioration continue", text: "Mesurer les retours, corriger les problèmes et ajuster le dispositif." },
];

const LIMITS = [
  "ne remplace pas un dialogue avec les équipes ;",
  "ne permet pas d'évaluer la performance individuelle ;",
  "ne doit pas être utilisé pour sanctionner des collaborateurs ;",
  "ne remplace pas une enquête RH réelle ;",
  "ne traite pas de données personnelles dans ce prototype.",
];

export default function ResponsibleAI() {
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Transformer sans imposer : accompagner, écouter, ajuster" subtitle="Les principes qui guident la conduite du changement avec ChangePulse." />
      <div className="grid gap-4 sm:grid-cols-2">
        {PRINCIPLES.map((p) => (
          <Card key={p.title} className="p-5">
            <div className="mb-2 flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/15 text-accent"><p.icon className="h-5 w-5" /></span>
              <h3 className="font-bold text-ink">{p.title}</h3>
            </div>
            <p className="text-sm leading-relaxed text-muted">{p.text}</p>
          </Card>
        ))}
      </div>
      <Card className="mt-5 p-6">
        <div className="mb-3 flex items-center gap-2 text-ink"><HeartHandshake className="h-5 w-5 text-success" /><h3 className="font-bold">Ce que ChangePulse ne fait pas</h3></div>
        <ul className="space-y-2">{LIMITS.map((l) => <li key={l} className="flex items-start gap-2 text-sm text-muted"><XCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" />{l}</li>)}</ul>
      </Card>
    </div>
  );
}
