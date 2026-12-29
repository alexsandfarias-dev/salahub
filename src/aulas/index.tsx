import { AtividadeFinal } from "../telas/AtividadeFinal";
import type { Aula, Etapa } from "../tipos";
import { montar } from "./padrao";
import { so01 } from "./so01";
import { so02 } from "./so02";
import { so03 } from "./so03";
import { so04 } from "./so04";

/** Aulas com simulações próprias. As demais são montadas a partir de dados/so.ts. */
const proprias: Record<number, Etapa[]> = { 1: so01, 2: so02, 3: so03, 4: so04 };
/** Etapa (a partir de 1) em que começa cada objeto de conhecimento nas aulas próprias. */
const INICIO: Record<number, Record<number, number>> = { 1: { 341: 3 }, 2: { 342: 3, 343: 10 }, 3: { 344: 3, 345: 10 }, 4: { 346: 3, 347: 6 } };
/** Dá a cada etapa o nome da parte em que ela está: abertura, objeto de conhecimento, atividades ou revisão. */
const nomear = (a: Aula, etapas: Etapa[]): Etapa[] => {
  const inicio = INICIO[a.n] ?? Object.fromEntries(a.oc.map((o, i) => [o.num, i + 2]));
  const fim = etapas.findIndex((e) => /^(Mapa mental|Exemplos do dia a dia)$/.test(e.t));
  return etapas.map((e, i) => {
    if (e.parte && e.parte !== "Aula") return e;
    if (fim >= 0 && i >= fim) return { ...e, parte: "Síntese" };
    const o = a.oc.findLast((x) => i + 1 >= inicio[x.num]);
    return { ...e, oc: o?.num, parte: o ? `OC ${o.num}: ${o.titulo}` : "Abertura" };
  });
};
const montadas = new Map<number, Etapa[]>();

export const temSimulacoes = (a: Aula) => a.n in proprias;
export const etapasDa = (a: Aula): Etapa[] => {
  if (!montadas.has(a.n)) {
    const x = nomear(a, proprias[a.n] ?? montar(a));
    montadas.set(a.n, [...x, { t: "Atividade obrigatória", parte: "Para abrir a próxima aula", corpo: <AtividadeFinal aula={a} antes={x.length} titulos={x.map((e) => e.t)} /> }]);
  }
  return montadas.get(a.n)!;
};
export const inicioDo = (a: Aula, oc: number) => etapasDa(a).findIndex((e) => e.oc === oc) + 1;
