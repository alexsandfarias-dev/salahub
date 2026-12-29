// Nomes das unidades, como no plano de ensino. Uma aula pode reunir objetos de duas unidades.
import type { Aula } from "../tipos";

const UNIDADES: [primeiro: number, nome: string][] = [
  [341, "Unidade I: Introdução aos Sistemas Operacionais e Conceitos de Hardware"],
  [346, "Unidade II: Concorrência e Estrutura dos Sistemas Operacionais"],
  [351, "Unidade III: Processos e Threads"],
  [356, "Unidade IV: Sincronização, Comunicação entre Processos e Gerência do Processador"],
  [361, "Unidade V: Gerência de Memória e Memória Virtual"],
  [366, "Unidade VI: Sistema de Arquivos e Gerência de Dispositivos"],
];
export const unidadeDo = (oc: number) => UNIDADES.findLast(([p]) => oc >= p)![1];
export interface Unidade { nome: string; itens: { aula: Aula; num: number; titulo: string }[] }
/** Objetos de conhecimento na ordem do plano, cada um com a aula em que é trabalhado. */
export const porUnidade = (aulas: Aula[]): Unidade[] => {
  const todos = aulas.flatMap((aula) => aula.oc.map((o) => ({ aula, num: o.num, titulo: o.titulo })));
  return UNIDADES.map(([, nome]) => ({ nome, itens: todos.filter((x) => unidadeDo(x.num) === nome) }));
};
