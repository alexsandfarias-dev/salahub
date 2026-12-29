// Progresso, favoritas, anotações e tema. Ficam só no navegador de quem usa.
import { useSyncExternalStore } from "react";

export interface Estado { vistas: Record<string, number[]>; ultima: Record<string, number>; recente: number | null; favoritas: number[]; notas: Record<string, string>; tema: "claro" | "escuro" | null }
const CHAVE = "salahub:v1";
const VAZIO: Estado = { vistas: {}, ultima: {}, recente: null, favoritas: [], notas: {}, tema: null };

const ler = (): Estado => {
  try {
    const x = JSON.parse(localStorage.getItem(CHAVE) ?? "{}");
    return x && typeof x === "object" ? { ...VAZIO, ...x } : VAZIO;
  } catch { return VAZIO; }
};
let estado = ler();
const ouvintes = new Set<() => void>();
const avisar = () => ouvintes.forEach((f) => f());
const mudar = (x: Partial<Estado>) => {
  estado = { ...estado, ...x };
  try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch { /* sem armazenamento, vale só nesta visita */ }
  avisar();
};
// Mantém iguais as abas abertas ao mesmo tempo.
addEventListener("storage", (e) => { if (e.key === CHAVE) { estado = ler(); avisar(); } });

export const useEstado = () => useSyncExternalStore((f) => { ouvintes.add(f); return () => ouvintes.delete(f); }, () => estado);

export const acoes = {
  visitar(aula: number, etapa: number) {
    const v = estado.vistas[aula] ?? [];
    if (v.includes(etapa) && estado.ultima[aula] === etapa && estado.recente === aula) return;
    mudar({ vistas: { ...estado.vistas, [aula]: v.includes(etapa) ? v : [...v, etapa] }, ultima: { ...estado.ultima, [aula]: etapa }, recente: aula });
  },
  concluir: (aula: number, total: number) => mudar({ vistas: { ...estado.vistas, [aula]: Array.from({ length: total }, (_, i) => i) } }),
  recomecar: (aula: number) => mudar({ vistas: { ...estado.vistas, [aula]: [] }, ultima: { ...estado.ultima, [aula]: 0 } }),
  favoritar: (aula: number) => mudar({ favoritas: estado.favoritas.includes(aula) ? estado.favoritas.filter((x) => x !== aula) : [...estado.favoritas, aula] }),
  anotar: (aula: number, texto: string) => mudar({ notas: { ...estado.notas, [aula]: texto } }),
  tema: (tema: Estado["tema"]) => mudar({ tema }),
};

/** De 0 a 100. Só chega a 100 quando todas as etapas foram vistas. */
export const progresso = (e: Estado, aula: number, total: number) => {
  const n = new Set((e.vistas[aula] ?? []).filter((k) => k < total)).size;
  return n >= total ? 100 : Math.min(99, Math.round((n / total) * 100));
};
