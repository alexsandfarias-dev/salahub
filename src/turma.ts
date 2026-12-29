// Lê a lista de alunos colada pelo professor: só lógica, com testes.
export interface Aluno { email: string; nome: string }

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
