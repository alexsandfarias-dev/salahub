// Quem está conectado. O Firebase só é baixado quando o site está configurado.
import { useEffect, useState, useSyncExternalStore } from "react";
import { comConta, enviar, semConta, soltarConta } from "../estado";
import { aberta, type Nota, type Notas } from "../atividade";
import { firebaseConfig } from "./config";
import type { Aluno, Cadastro, Ficha } from "../turma";
import type { Papel, Servico, Usuario } from "./tipos";

export const demonstracao = import.meta.env.VITE_DEMO === "1";
export const contasLigadas = demonstracao || !!firebaseConfig.apiKey || !!import.meta.env.VITE_EMULADOR;

/** "confirmar": falta confirmar o e-mail. "barrado": o e-mail não está na lista da turma. */
interface Sessao { fase: "carregando" | "fora" | "confirmar" | "barrado" | "dentro" | "falhou"; usuario: Usuario | null; papel?: Papel; /** Notas das atividades. Indefinido enquanto carrega. */ notas?: Notas; /** Última aula aberta à mão pelo administrador. */ ate?: number }
let sessao: Sessao = { fase: contasLigadas ? "carregando" : "fora", usuario: null };
const ouvintes = new Set<() => void>();
const por = (x: Sessao) => { sessao = x; ouvintes.forEach((f) => f()); };
export const useSessao = () => useSyncExternalStore((f) => { ouvintes.add(f); return () => ouvintes.delete(f); }, () => sessao);

let servico: Servico | null = null;
const pronto = (): Servico => { if (!servico) throw Object.assign(new Error(), { code: "salahub/sem-servico" }); return servico; };

export async function iniciar() {
  if (!contasLigadas) { semConta(); return; }
  try {
    servico = demonstracao ? (await import("./demonstracao")).criar() : (await import("./firebase")).criar();
    let parar = () => {}, pararNotas = () => {}, daNota = "";
    const fechar = (fase: Sessao["fase"], usuario: Usuario | null) => { pararNotas(); daNota = ""; soltarConta(); semConta(); por({ fase, usuario }); };
    servico.observar((u) => {
      parar(); parar = () => {};
      if (!u) fechar("fora", null);
      else if (!u.confirmado) { fechar("confirmar", u); void servico!.registrar().catch(() => {}); }
      else {
        if (sessao.fase !== "dentro") por({ fase: "carregando", usuario: u });
        parar = servico!.acesso(u, (papel, ate) => {
          if (!papel) { fechar("barrado", u); return; }
          comConta(u.uid, servico!);
          por({ fase: "dentro", usuario: sessao.usuario?.uid === u.uid ? sessao.usuario : u, papel, ate, notas: papel === "administrador" ? {} : sessao.notas });
          if (papel === "aluno" && daNota !== u.uid) { daNota = u.uid; pararNotas = servico!.ouvirNotas(u.uid, (notas) => por({ ...sessao, notas }), () => por({ ...sessao, notas: sessao.notas ?? {} })); }
        }, () => fechar("falhou", u));
      }
    });
  } catch { semConta(); por({ fase: "falhou", usuario: null }); }
}

export const conta = {
  entrarGoogle: (manter: boolean) => pronto().entrarGoogle(manter),
  entrar: (e: string, s: string, manter: boolean) => pronto().entrar(e.trim(), s, manter),
  async cadastrar(nome: string, e: string, s: string, ficha: Ficha) { await pronto().cadastrar(nome.trim(), e.trim(), s, ficha); if (sessao.usuario) por({ ...sessao, usuario: { ...sessao.usuario, nome: nome.trim() } }); },
  reenviar: () => pronto().reenviar(),
  atualizar: () => pronto().atualizar(),
  ouvirTurma: (f: (l: Aluno[]) => void, falhou: () => void) => pronto().ouvirTurma(f, falhou),
  ouvirCadastros: (f: (l: Cadastro[]) => void, falhou: () => void) => pronto().ouvirCadastros(f, falhou),
  ouvirTodasNotas: (f: (n: Map<string, Notas>) => void, falhou: () => void) => pronto().ouvirTodasNotas(f, falhou),
  responder: (aula: number, r: string[], antes: Nota | undefined) => pronto().responder(sessao.usuario!.uid, aula, r, antes),
  corrigir: (aula: number) => pronto().corrigir(sessao.usuario!.uid, aula),
  incluir: (l: Aluno[]) => pronto().incluir(l),
  abrirAte: (e: string, aula: number) => pronto().abrirAte(e, aula),
  remover: (e: string) => pronto().remover(e),
  recuperar: (e: string) => pronto().recuperar(e.trim()),
  async sair() { await Promise.race([enviar(), new Promise((r) => setTimeout(r, 3000))]); soltarConta(); await pronto().sair(); },
  async renomear(nome: string) { await pronto().renomear(nome.trim()); por({ ...sessao, usuario: { ...sessao.usuario!, nome: nome.trim() } }); },
  /** Guarda os dados de estudante de quem já entrou. */
  async completar(nome: string, ficha: Ficha) { if (nome.trim() !== sessao.usuario?.nome) await conta.renomear(nome); await pronto().registrar(ficha); },
  async excluir(senha: string) { await pronto().excluir(senha); },
};

/** Diz se a pessoa pode abrir uma aula. O administrador abre todas. */
export function useAbertas() {
  const { papel, notas, ate } = useSessao();
  return (aula: number) => !contasLigadas || papel === "administrador" || aberta(aula, notas ?? {}, ate);
}

/** Dados de estudante de quem entrou. Undefined enquanto carrega, null se não deu para ler. */
export function useFicha(uid?: string) {
  const [ficha, setFicha] = useState<Ficha | null>();
  useEffect(() => { setFicha(undefined); return uid ? pronto().ouvirFicha(uid, setFicha, () => setFicha(null)) : undefined; }, [uid]);
  return ficha;
}

const ERROS: Record<string, string> = {
  "auth/invalid-credential": "E-mail ou senha incorretos.",
  "auth/wrong-password": "E-mail ou senha incorretos.",
  "auth/user-not-found": "E-mail ou senha incorretos.",
  "auth/invalid-email": "Confira o e-mail digitado.",
  "auth/email-already-in-use": "Já existe uma conta com este e-mail. Tente entrar.",
  "auth/weak-password": "Escolha uma senha mais forte.",
  "auth/password-does-not-meet-requirements": "Escolha uma senha mais forte.",
  "auth/too-many-requests": "Muitas tentativas. Aguarde alguns minutos.",
  "auth/user-disabled": "Esta conta está desativada.",
  "auth/network-request-failed": "Sem conexão. Verifique a internet e tente de novo.",
  "auth/popup-blocked": "O navegador bloqueou a janela do Google. Libere e tente de novo.",
  "auth/unauthorized-domain": "Este endereço ainda não foi autorizado no Firebase.",
  "auth/operation-not-allowed": "Esta forma de entrar ainda não foi ativada no Firebase.",
  "auth/user-mismatch": "Use a mesma conta com que você entrou.",
  "salahub/sem-gabarito": "A correção desta atividade ainda não está pronta. Avise o professor.",
  "permission-denied": "O banco de dados recusou a gravação.",
};
/** Texto para a tela, ou null quando a pessoa só desistiu. */
export const mensagem = (e: unknown): string | null => {
  const c = (e as { code?: string })?.code ?? "";
  if (c === "auth/popup-closed-by-user" || c === "auth/cancelled-popup-request" || c === "auth/user-cancelled") return null;
  return ERROS[c] ?? "Não deu certo agora. Tente de novo em instantes.";
};
