// Contas de mentira, só na memória, para mostrar as telas sem Firebase. Não entra no site publicado.
import { aplicar, normalizar } from "../progresso";
import { lerFicha, type Aluno, type Cadastro, type Ficha } from "../turma";
import type { Dados, Papel, Servico, Usuario } from "./tipos";

export function criar(): Servico {
  let atual: Usuario | null = null, avisar: (u: Usuario | null) => void = () => {};
  const dados = new Map<string, Dados>(), ouvintes = new Map<string, (d: Dados) => void>();
  const turma = new Map<string, Aluno>([["aluno@exemplo.com", "Ana Exemplo"], ["bruno@exemplo.com", "Bruno Exemplo"]].map(([email, nome]) => [email, { email, nome }]));
  let naTurma: (() => void) | null = null, naLista: (() => void) | null = null, nosCadastros: (() => void) | null = null;
  const mudou = () => { naTurma?.(); naLista?.(); nosCadastros?.(); fichas.forEach((f) => f()); }, dias = (n: number) => new Date(Date.now() - n * 864e5);
  const cadastros = new Map<string, Cadastro>([["aluno@exemplo.com", "Ana Exemplo", true, 1], ["caio@exemplo.com", "Caio Visitante", true, 0], ["duda@exemplo.com", "Duda Visitante", false, 3]].map(([e, nome, confirmado, d]) => [e as string, { uid: e as string, email: e as string, nome: nome as string, confirmado: confirmado as boolean, google: false, acesso: dias(d as number), ficha: lerFicha(d === 3 ? {} : { matricula: `2027${1001 + (d as number)}`, curso: "Análise e Desenvolvimento de Sistemas", turma: "ADS 2A", turno: "Noturno" }) }]));
  const fichas = new Map<string, () => void>();
  const anotar = (ficha?: Ficha) => { if (atual) { const { uid, nome, email, confirmado, temSenha } = atual; cadastros.set(email, { uid, nome, email, confirmado, google: !temSenha, acesso: new Date(), ficha: ficha ?? cadastros.get(email)?.ficha ?? lerFicha({}) }); mudou(); } };
  const entrar = async (nome: string, email: string, temSenha: boolean, confirmado = true, ficha?: Ficha) => { atual = { uid: email, nome, email: email.toLowerCase(), foto: null, temSenha, confirmado }; anotar(ficha); avisar(atual); };
  return {
    observar(f) { avisar = f; queueMicrotask(() => f(atual)); return () => {}; },
    entrarGoogle: () => entrar("Administrador", "admin@exemplo.com", false),
    entrar: (email) => entrar(turma.get(email.toLowerCase())?.nome || email.split("@")[0], email, true),
    cadastrar: (nome, email, _senha, ficha) => entrar(nome, email, true, false, ficha),
    recuperar: async () => {},
    reenviar: async () => {},
    async atualizar() { if (atual) { atual = { ...atual, confirmado: true }; anotar(); avisar(atual); } },
    acesso(u, f) {
      naTurma = () => f(((u.email === "admin@exemplo.com" && "administrador") || (turma.has(u.email) && "aluno") || null) as Papel | null);
      queueMicrotask(() => naTurma?.());
      return () => { naTurma = null; };
    },
    ouvirTurma(f) { naLista = () => f([...turma.values()]); queueMicrotask(() => naLista?.()); return () => { naLista = null; }; },
    ouvirCadastros(f) { nosCadastros = () => f([...cadastros.values()]); queueMicrotask(() => nosCadastros?.()); return () => { nosCadastros = null; }; },
    registrar: async (ficha) => { anotar(ficha); },
    ouvirFicha(uid, f) { const g = () => f(cadastros.get(uid)?.ficha ?? lerFicha({})); fichas.set(uid, g); queueMicrotask(g); return () => { fichas.delete(uid); }; },
    async incluir(l) { l.forEach((a) => turma.set(a.email, a)); mudou(); },
    async remover(email) { turma.delete(email); mudou(); },
    async sair() { atual = null; avisar(null); },
    async renomear(nome) { if (atual) atual = { ...atual, nome }; },
    async excluir() { if (atual) dados.delete(atual.uid); atual = null; avisar(null); },
    ouvir(uid, f) { ouvintes.set(uid, f); queueMicrotask(() => f(dados.get(uid) ?? {})); return () => ouvintes.delete(uid); },
    async gravar(uid, g) { const d = dados.get(uid) ?? {}; const n = { ...d, so: g.so ? aplicar(normalizar(d.so), g.so) : d.so }; dados.set(uid, n); ouvintes.get(uid)?.(n); },
  };
}
