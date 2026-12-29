// Contas de mentira, só na memória, para mostrar as telas sem Firebase. Não entra no site publicado.
import { aplicar, normalizar } from "../progresso";
import type { Dados, Servico, Usuario } from "./tipos";

export function criar(): Servico {
  let atual: Usuario | null = null, avisar: (u: Usuario | null) => void = () => {};
  const dados = new Map<string, Dados>(), ouvintes = new Map<string, (d: Dados) => void>();
  const entrar = async (nome: string, email: string, temSenha: boolean) => { atual = { uid: email, nome, email, foto: null, temSenha }; avisar(atual); };
  return {
    observar(f) { avisar = f; queueMicrotask(() => f(atual)); return () => {}; },
    entrarGoogle: () => entrar("Estudante de exemplo", "estudante@exemplo.com", false),
    entrar: (email) => entrar(email.split("@")[0], email, true),
    cadastrar: (nome, email) => entrar(nome, email, true),
    recuperar: async () => {},
    async sair() { atual = null; avisar(null); },
    async renomear(nome) { if (atual) atual = { ...atual, nome }; },
    async excluir() { if (atual) dados.delete(atual.uid); atual = null; avisar(null); },
    ouvir(uid, f) { ouvintes.set(uid, f); queueMicrotask(() => f(dados.get(uid) ?? {})); return () => ouvintes.delete(uid); },
    async gravar(uid, g) { const d = dados.get(uid) ?? {}; const n = { ...d, ...(g.curso === undefined ? {} : { curso: g.curso }), so: g.so ? aplicar(normalizar(d.so), g.so) : d.so }; dados.set(uid, n); ouvintes.get(uid)?.(n); },
  };
}
