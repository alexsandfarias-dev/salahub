// Quem está conectado. O Firebase só é baixado quando o site está configurado.
import { useSyncExternalStore } from "react";
import { comConta, enviar, semConta, soltarConta } from "../estado";
import { firebaseConfig } from "./config";
import type { Servico, Usuario } from "./tipos";

export const demonstracao = import.meta.env.VITE_DEMO === "1";
export const contasLigadas = demonstracao || !!firebaseConfig.apiKey || !!import.meta.env.VITE_EMULADOR;

interface Sessao { fase: "carregando" | "fora" | "dentro" | "falhou"; usuario: Usuario | null }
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
    servico.observar((u) => {
      if (u) { comConta(u.uid, servico!); por({ fase: "dentro", usuario: u }); }
      else { semConta(); por({ fase: "fora", usuario: null }); }
    });
  } catch { semConta(); por({ fase: "falhou", usuario: null }); }
}

export const conta = {
  entrarGoogle: (manter: boolean) => pronto().entrarGoogle(manter),
  entrar: (e: string, s: string, manter: boolean) => pronto().entrar(e.trim(), s, manter),
  async cadastrar(nome: string, e: string, s: string) { await pronto().cadastrar(nome.trim(), e.trim(), s); if (sessao.usuario) por({ ...sessao, usuario: { ...sessao.usuario, nome: nome.trim() } }); },
  recuperar: (e: string) => pronto().recuperar(e.trim()),
  async sair() { await Promise.race([enviar(), new Promise((r) => setTimeout(r, 3000))]); soltarConta(); await pronto().sair(); },
  async renomear(nome: string) { await pronto().renomear(nome.trim()); por({ ...sessao, usuario: { ...sessao.usuario!, nome: nome.trim() } }); },
  async excluir(senha: string) { await pronto().excluir(senha); },
};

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
  "permission-denied": "O banco de dados recusou a gravação.",
};
/** Texto para a tela, ou null quando a pessoa só desistiu. */
export const mensagem = (e: unknown): string | null => {
  const c = (e as { code?: string })?.code ?? "";
  if (c === "auth/popup-closed-by-user" || c === "auth/cancelled-popup-request" || c === "auth/user-cancelled") return null;
  return ERROS[c] ?? "Não deu certo agora. Tente de novo em instantes.";
};
