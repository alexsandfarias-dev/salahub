import type { Nota, Notas } from "../atividade";
import type { Mudanca } from "../progresso";
import type { Aluno, Cadastro, Ficha } from "../turma";

export interface Usuario { uid: string; nome: string; email: string; foto: string | null; /** O e-mail foi confirmado. Com o Google, já vem assim. */ confirmado: boolean; /** Entra com e-mail e senha, e não só com o Google. */ temSenha: boolean }
export type Papel = "administrador" | "aluno";
export interface Dados { so?: unknown }
export interface Gravacao { so?: Mudanca }

export interface Servico {
  observar(f: (u: Usuario | null) => void): () => void;
  entrarGoogle(manter: boolean): Promise<void>;
  entrar(email: string, senha: string, manter: boolean): Promise<void>;
  cadastrar(nome: string, email: string, senha: string, ficha: Ficha): Promise<void>;
  recuperar(email: string): Promise<void>;
  /** Manda de novo o link que confirma o e-mail. */
  reenviar(): Promise<void>;
  /** Busca a situação atual da pessoa e avisa quem está observando. */
  atualizar(): Promise<void>;
  /** Diz se a pessoa está na turma, agora e a cada mudança. Null quer dizer que não está. */
  acesso(u: Usuario, f: (p: Papel | null, ate: number) => void, falhou: () => void): () => void;
  ouvirTurma(f: (l: Aluno[]) => void, falhou: () => void): () => void;
  ouvirCadastros(f: (l: Cadastro[]) => void, falhou: () => void): () => void;
  /** Anota que a pessoa tem conta, para o painel do administrador. */
  registrar(ficha?: Ficha): Promise<void>;
  ouvirFicha(uid: string, f: (x: Ficha) => void, falhou: () => void): () => void;
  incluir(l: Aluno[]): Promise<void>;
  /** Abre as aulas até esta para um aluno. */
  abrirAte(email: string, aula: number): Promise<void>;
  remover(email: string): Promise<void>;
  ouvirNotas(uid: string, f: (n: Notas) => void, falhou: () => void): () => void;
  /** Para o painel: as notas de todos, por pessoa. */
  ouvirTodasNotas(f: (n: Map<string, Notas>) => void, falhou: () => void): () => void;
  /** Envia as respostas ("a" a "d", uma por pergunta). */
  responder(uid: string, aula: number, respostas: string[], antes: Nota | undefined): Promise<void>;
  /** Pede a nota da última tentativa. */
  corrigir(uid: string, aula: number): Promise<void>;
  sair(): Promise<void>;
  renomear(nome: string): Promise<void>;
  /** Apaga os dados e a conta. Pede a senha, ou o Google, outra vez. */
  excluir(senha: string): Promise<void>;
  ouvir(uid: string, f: (d: Dados) => void, falhou: () => void): () => void;
  gravar(uid: string, g: Gravacao): Promise<void>;
}
