import type { Aula, Etapa } from "../tipos";
import { montar } from "./padrao";
import { so01 } from "./so01";
import { so02 } from "./so02";
import { so03 } from "./so03";

/** Aulas com simulações próprias. As demais são montadas a partir de dados/so.ts. */
const proprias: Record<number, Etapa[]> = { 1: so01, 2: so02, 3: so03 };
const montadas = new Map<number, Etapa[]>();

export const temSimulacoes = (a: Aula) => a.n in proprias;
export const etapasDa = (a: Aula): Etapa[] => {
  if (proprias[a.n]) return proprias[a.n];
  if (!montadas.has(a.n)) montadas.set(a.n, montar(a));
  return montadas.get(a.n)!;
};
