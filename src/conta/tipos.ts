import type { Mudanca } from "../progresso";

export interface Usuario { uid: string; nome: string; email: string; foto: string | null; /** Entra com e-mail e senha, e não só com o Google. */ temSenha: boolean }
export interface Dados { curso?: string; so?: unknown }
export interface Gravacao { curso?: string; so?: Mudanca }

export interface Servico {
  observar(f: (u: Usuario | null) => void): () => void;
  entrarGoogle(manter: boolean): Promise<void>;
  entrar(email: string, senha: string, manter: boolean): Promise<void>;
  cadastrar(nome: string, email: string, senha: string): Promise<void>;
  recuperar(email: string): Promise<void>;
  sair(): Promise<void>;
  renomear(nome: string): Promise<void>;
  /** Apaga os dados e a conta. Pede a senha, ou o Google, outra vez. */
  excluir(senha: string): Promise<void>;
  ouvir(uid: string, f: (d: Dados) => void, falhou: () => void): () => void;
  gravar(uid: string, g: Gravacao): Promise<void>;
}
