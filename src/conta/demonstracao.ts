// Contas de mentira, só na memória, para mostrar as telas sem Firebase. Não entra no site publicado.
import { aplicar, normalizar } from "../progresso";
import type { Aluno } from "../turma";
import type { Dados, Papel, Servico, Usuario } from "./tipos";

export function criar(): Servico {
  let atual: Usuario | null = null, avisar: (u: Usuario | null) => void = () => {};
  const dados = new Map<string, Dados>(), ouvintes = new Map<string, (d: Dados) => void>();
  const turma = new Map<string, Aluno>([["aluno@exemplo.com", "Ana Exemplo"], ["bruno@exemplo.com", "Bruno Exemplo"]].map(([email, nome]) => [email, { email, nome }]));
  let naTurma: (() => void) | null = null, naLista: (() => void) | null = null;
  const mudou = () => { naTurma?.(); naLista?.(); };
  const entrar = async (nome: string, email: string, temSenha: boolean, confirmado = true) => { atual = { uid: email, nome, email: email.toLowerCase(), foto: null, temSenha, confirmado }; avisar(atual); };
  return {
    observar(f) { avisar = f; queueMicrotask(() => f(atual)); return () => {}; },
    entrarGoogle: () => entrar("Professor Exemplo", "professor@exemplo.com", false),
    entrar: (email) => entrar(turma.get(email.toLowerCase())?.nome || email.split("@")[0], email, true),
    cadastrar: (nome, email) => entrar(nome, email, true, false),
    recuperar: async () => {},
    reenviar: async () => {},
    async atualizar() { if (atual) { atual = { ...atual, confirmado: true }; avisar(atual); } },
    acesso(u, f) {
      naTurma = () => f(((u.email === "professor@exemplo.com" && "professor") || (turma.has(u.email) && "aluno") || null) as Papel | null);
      queueMicrotask(() => naTurma?.());
      return () => { naTurma = null; };
    },
    ouvirTurma(f) { naLista = () => f([...turma.values()]); queueMicrotask(() => naLista?.()); return () => { naLista = null; }; },
    async incluir(l) { l.forEach((a) => turma.set(a.email, a)); mudou(); },
    async remover(email) { turma.delete(email); mudou(); },
    async sair() { atual = null; avisar(null); },
    async renomear(nome) { if (atual) atual = { ...atual, nome }; },
    async excluir() { if (atual) dados.delete(atual.uid); atual = null; avisar(null); },
    ouvir(uid, f) { ouvintes.set(uid, f); queueMicrotask(() => f(dados.get(uid) ?? {})); return () => ouvintes.delete(uid); },
    async gravar(uid, g) { const d = dados.get(uid) ?? {}; const n = { ...d, ...(g.curso === undefined ? {} : { curso: g.curso }), so: g.so ? aplicar(normalizar(d.so), g.so) : d.so }; dados.set(uid, n); ouvintes.get(uid)?.(n); },
  };
}
