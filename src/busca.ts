import type { Aula, Etapa } from "./tipos";

const simples = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
export interface Achado { aula: Aula; etapa?: number; trecho?: string }

/** Procura em títulos, etapas, objetos de conhecimento e tópicos. No máximo um resultado por aula. */
export function buscar(aulas: { aula: Aula; etapas: Etapa[] }[], texto: string): Achado[] {
  const p = simples(texto).split(/\s+/).filter(Boolean);
  if (!p.length) return [];
  const bate = (s: string) => { const x = simples(s); return p.every((y) => x.includes(y)); };
  return aulas.flatMap(({ aula, etapas }): Achado[] => {
    if (bate(`aula ${aula.n} ${aula.titulo}`)) return [{ aula }];
    const etapa = etapas.findIndex((e) => bate(e.t));
    if (etapa >= 0) return [{ aula, etapa, trecho: etapas[etapa].t }];
    for (const o of aula.oc) {
      const trecho = [`OC ${o.num}: ${o.titulo}`, ...o.topicos].find(bate);
      if (trecho) return [{ aula, trecho }];
    }
    return aula.oc.some((o) => bate(o.texto)) ? [{ aula, trecho: "No texto da aula" }] : [];
  });
}
