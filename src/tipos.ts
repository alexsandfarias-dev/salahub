import type { ReactNode } from "react";

export interface Objeto { num: number; titulo: string; texto: string; topicos: string[] }
export interface Aula { n: number; data: string; bloco: string; titulo: string; oc: Objeto[]; objetivos: string[]; exemplos: string[]; exercicios: string[]; leitura: string }
export interface Prova { data: string; bloco: string; titulo: string; prova: string }
export interface Disciplina { nome: string; semestre: string; dia: string; ano: number; referencias: string[]; livro: string; aulas: (Aula | Prova)[] }

/** Uma etapa da aula: o nome no índice, o que aparece na tela e a parte da aula, quando houver. */
export interface Etapa { t: string; corpo: ReactNode; parte?: string; oc?: number }

export const ehAula = (x: Aula | Prova): x is Aula => "n" in x;
