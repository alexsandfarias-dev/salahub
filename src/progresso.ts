// Progresso, favoritas e anotações: só lógica, sem navegador nem Firebase.
export interface Progresso { vistas: Record<string, number[]>; ultima: Record<string, number>; recente: number | null; favoritas: Record<string, boolean>; notas: Record<string, string> }
/** Em "vistas" vão só as etapas a acrescentar. Nos outros campos, o valor novo. */
export type Mudanca = Partial<Progresso>;
export const VAZIO: Progresso = { vistas: {}, ultima: {}, recente: null, favoritas: {}, notas: {} };
export const MAX_NOTA = 10000;

export const aplicar = (p: Progresso, m: Mudanca): Progresso => {
  const vistas = { ...p.vistas };
  for (const [a, k] of Object.entries(m.vistas ?? {})) vistas[a] = [...new Set([...(vistas[a] ?? []), ...k])].sort((x, y) => x - y);
  return { vistas, ultima: { ...p.ultima, ...m.ultima }, recente: m.recente ?? p.recente, favoritas: { ...p.favoritas, ...m.favoritas }, notas: { ...p.notas, ...m.notas } };
};
/** Junta duas mudanças ainda não enviadas. */
export const juntar = (a: Mudanca, b: Mudanca): Mudanca => {
  const r = aplicar({ ...VAZIO, ...a }, b), m: Mudanca = {};
  if (a.vistas || b.vistas) m.vistas = r.vistas;
  if (a.ultima || b.ultima) m.ultima = r.ultima;
  if (r.recente !== null) m.recente = r.recente;
  if (a.favoritas || b.favoritas) m.favoritas = r.favoritas;
  if (a.notas || b.notas) m.notas = r.notas;
  return m;
};

const objeto = (x: unknown): Record<string, unknown> => (x && typeof x === "object" && !Array.isArray(x) ? (x as Record<string, unknown>) : {});
const inteiro = (x: unknown): x is number => Number.isInteger(x) && (x as number) >= 0 && (x as number) < 1000;
const filtrar = <T,>(x: unknown, f: (v: unknown) => T | undefined) => Object.fromEntries(Object.entries(objeto(x)).flatMap(([k, v]) => { const y = /^\d{1,3}$/.test(k) ? f(v) : undefined; return y === undefined ? [] : [[k, y]]; })) as Record<string, T>;

/** Aceita qualquer coisa que venha do navegador ou do banco e devolve só o que é válido. */
export const normalizar = (x: unknown): Progresso => {
  const o = objeto(x);
  return {
    vistas: filtrar(o.vistas, (v) => (Array.isArray(v) ? [...new Set(v.filter(inteiro))].sort((a, b) => a - b) : undefined)),
    ultima: filtrar(o.ultima, (v) => (inteiro(v) ? v : undefined)),
    recente: inteiro(o.recente) ? o.recente : null,
    // Até a versão 1.1, as favoritas eram uma lista de números.
    favoritas: Array.isArray(o.favoritas) ? Object.fromEntries(o.favoritas.filter(inteiro).map((n) => [n, true])) : filtrar(o.favoritas, (v) => (typeof v === "boolean" ? v : undefined)),
    notas: filtrar(o.notas, (v) => (typeof v === "string" ? v.slice(0, MAX_NOTA) : undefined)),
  };
};
export const temAlgo = (p: Progresso) => Object.values(p.vistas).some((v) => v.length > 0) || Object.values(p.favoritas).some(Boolean) || Object.values(p.notas).some((n) => n.trim());

/** Traz o progresso do navegador para a conta sem apagar nada: se houver duas anotações, ficam as duas. */
export const trazer = (conta: Progresso, local: Progresso): Mudanca => {
  const notas: Record<string, string> = {};
  for (const [a, n] of Object.entries(local.notas)) {
    const c = conta.notas[a]?.trim();
    if (n.trim() && !c?.includes(n.trim())) notas[a] = (c ? `${c}\n\n${n}` : n).slice(0, MAX_NOTA);
  }
  return { vistas: local.vistas, ultima: Object.fromEntries(Object.entries(local.ultima).filter(([a]) => !(a in conta.ultima))), recente: conta.recente ?? local.recente, favoritas: Object.fromEntries(Object.entries(local.favoritas).filter(([, v]) => v)), notas };
};

/** De 0 a 100. Só chega a 100 quando todas as etapas foram vistas. */
export const porcento = (p: Progresso, aula: number, total: number) => {
  const n = (p.vistas[aula] ?? []).filter((k) => k < total).length;
  return n >= total ? 100 : Math.min(99, Math.round((n / total) * 100));
};
