import type { Analysis } from "./types";
import { SEED_ANALYSES } from "../data/demo";

const KEY = "changepulse.projects.v1";

export function loadProjects(): Analysis[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) { localStorage.setItem(KEY, JSON.stringify(SEED_ANALYSES)); return SEED_ANALYSES; }
    return JSON.parse(raw) as Analysis[];
  } catch { return SEED_ANALYSES; }
}
export function saveProjects(list: Analysis[]): void { localStorage.setItem(KEY, JSON.stringify(list)); }
export function upsertProject(a: Analysis): Analysis[] {
  const list = loadProjects();
  const idx = list.findIndex((x) => x.id === a.id);
  if (idx >= 0) list[idx] = a; else list.unshift(a);
  saveProjects(list); return list;
}
export function deleteProject(id: string): Analysis[] {
  const list = loadProjects().filter((x) => x.id !== id);
  saveProjects(list); return list;
}
export function getProject(id: string): Analysis | undefined { return loadProjects().find((x) => x.id === id); }
export function resetDemo(): Analysis[] { saveProjects(SEED_ANALYSES); return SEED_ANALYSES; }
export function exportJSON(): string { return JSON.stringify(loadProjects(), null, 2); }
export function importJSON(raw: string): { ok: boolean; count: number; error?: string } {
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return { ok: false, count: 0, error: "Le fichier doit contenir une liste de projets." };
    const valid = data.filter((x) => x && typeof x.id === "string" && typeof x.title === "string" && Array.isArray(x.teams));
    if (valid.length === 0) return { ok: false, count: 0, error: "Aucun projet valide trouvé." };
    saveProjects(valid as Analysis[]);
    return { ok: true, count: valid.length };
  } catch { return { ok: false, count: 0, error: "Fichier JSON invalide." }; }
}
