import {
  UserCog, Briefcase, Bot, Laptop, Users2, Workflow, FolderKanban, Users, Gauge,
  AlertTriangle, Megaphone, GraduationCap, LifeBuoy, LineChart,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  UserCog, Briefcase, Bot, Laptop, Users2, Workflow, FolderKanban, Users, Gauge,
  AlertTriangle, Megaphone, GraduationCap, LifeBuoy, LineChart,
};
export function Icon({ name, className }: { name: string; className?: string }) {
  const C = MAP[name] || Workflow;
  return <C className={className} />;
}
