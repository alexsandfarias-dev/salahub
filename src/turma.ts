// Lista da turma e cadastros: só lógica, com testes.
export interface Aluno { email: string; nome: string; /** Última aula aberta à mão. */ ate?: number }
/** O que o aluno informa ao se cadastrar. */
export interface Ficha { matricula: string; curso: string; turma: string; turno: string }
export const CURSOS = ["Análise e Desenvolvimento de Sistemas", "Sistemas de Informação", "Ciência da Computação", "Engenharia de Software", "Engenharia de Computação", "Outro"];
export const TURNOS = ["Matutino", "Noturno"];
const campo = (x: unknown) => (typeof x === "string" ? x.trim() : "");
export const lerFicha = (d: Record<string, unknown> | undefined): Ficha => ({ matricula: campo(d?.matricula), curso: campo(d?.curso), turma: campo(d?.turma), turno: campo(d?.turno) });
export const completa = (f: Ficha) => !!(f.matricula && f.curso && f.turma && f.turno);
export const resumo = (f: Ficha) => [f.matricula && `Matrícula ${f.matricula}`, f.curso, f.turma && `Turma ${f.turma}`, f.turno].filter(Boolean).join(", ");

const EMAIL = /[^\s;,<>"'()]+@[^\s;,<>"'()]+\.[^\s;,<>"'()]+/;
/** Aceita um aluno por linha, com ou sem nome, ou vários e-mails na mesma linha. Linhas sem e-mail voltam em "semEmail". */
export function lerLista(texto: string): { alunos: Aluno[]; semEmail: string[] } {
  const alunos = new Map<string, Aluno>(), semEmail: string[] = [];
  const por = (email: string, nome: string) => { const e = email.toLowerCase().replace(/[./]+$/, ""); if (e.length <= 120 && !e.includes("/")) alunos.set(e, { email: e, nome: nome || alunos.get(e)?.nome || "" }); };
  for (const linha of texto.split(/\r?\n/).map((x) => x.trim()).filter(Boolean)) {
    const achados = linha.match(new RegExp(EMAIL, "g")) ?? [];
    if (!achados.length) semEmail.push(linha);
    else if (achados.length > 1) achados.forEach((e) => por(e, ""));
    // O nome é o maior pedaço de texto que sobra, sem números de matrícula.
    else por(achados[0]!, linha.replace(achados[0]!, "\t").split(/[\t;,<>"()]+/).map((x) => x.replace(/^[\d.\s-]+|[\d.\s-]+$/g, "").trim()).sort((a, b) => b.length - a.length)[0]?.slice(0, 80) ?? "");
  }
  return { alunos: [...alunos.values()], semEmail };
}

export interface Cadastro { uid: string; nome: string; email: string; confirmado: boolean; google: boolean; acesso: Date | null; ficha: Ficha }
/** "fora": tem conta, mas não está na turma. "sem-conta": está na turma e ainda não se cadastrou. */
export type Situacao = "turma" | "fora" | "sem-conta";
export interface Pessoa { email: string; nome: string; situacao: Situacao; confirmado: boolean; acesso: Date | null; dados: string; ate: number }
/** Junta a lista da turma com os cadastros, pelo e-mail. Quem espera liberação vem primeiro. */
export function cruzar(alunos: Aluno[], cadastros: Cadastro[], administrador: string): Pessoa[] {
  const contas = new Map(cadastros.map((c) => [c.email.toLowerCase(), c])), turma = new Map(alunos.map((a) => [a.email, a]));
  const peso: Record<Situacao, number> = { fora: 0, turma: 1, "sem-conta": 2 };
  return [...new Set([...turma.keys(), ...contas.keys()])].filter((e) => e !== administrador).map((email): Pessoa => {
    const a = turma.get(email), c = contas.get(email);
    return { email, nome: a?.nome || c?.nome || "", situacao: !a ? "fora" : c ? "turma" : "sem-conta", confirmado: !!c?.confirmado, acesso: c?.acesso ?? null, dados: c ? resumo(c.ficha) : "", ate: a?.ate ?? 1 };
  }).sort((x, y) => peso[x.situacao] - peso[y.situacao] || (x.nome || x.email).localeCompare(y.nome || y.email, "pt-BR"));
}
