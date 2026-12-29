// O que a tela usa: progresso, tema e situação do salvamento.
// Sem conta, fica no navegador. Com conta, fica no banco e não sobra cópia no computador.
import { useSyncExternalStore } from "react";
import type { Dados, Servico } from "./conta/tipos";
import { aplicar, juntar, normalizar, porcento, temAlgo, trazer, VAZIO, type Mudanca, type Progresso } from "./progresso";

type Tema = "claro" | "escuro" | null;
export interface Estado extends Progresso { tema: Tema; curso: string; carregado: boolean; salvamento: "salvo" | "salvando" | "erro"; /** Há progresso de antes do login neste navegador. */ temLocal: boolean }
const CHAVE = "salahub:v1", CHAVE_TEMA = "salahub:tema", CHAVE_NAO = "salahub:nao-trazer";

const guardar = (k: string, v: string | null) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* sem armazenamento, vale só nesta visita */ } };
const pegar = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const local = (): unknown => { try { return JSON.parse(pegar(CHAVE) ?? "{}"); } catch { return {}; } };
const temaSalvo = (): Tema => { const t = pegar(CHAVE_TEMA) ?? (local() as { tema?: string } | null)?.tema; return t === "claro" || t === "escuro" ? t : null; };

let estado: Estado = { ...VAZIO, tema: temaSalvo(), curso: "", carregado: false, salvamento: "salvo", temLocal: false };
const ouvintes = new Set<() => void>();
const por = (x: Partial<Estado>) => { estado = { ...estado, ...x }; ouvintes.forEach((f) => f()); };
export const useEstado = () => useSyncExternalStore((f) => { ouvintes.add(f); return () => ouvintes.delete(f); }, () => estado);

// "espera": ainda não se sabe se há alguém conectado, então nada é gravado.
let modo: "espera" | "local" | "conta" = "espera";
let conta: { uid: string; servico: Servico; parar: () => void } | null = null;
let pendente: Mudanca = {}, relogio: ReturnType<typeof setTimeout> | undefined;

const mudar = (m: Mudanca) => {
  por(aplicar(estado, m));
  if (modo === "local") { const { vistas, ultima, recente, favoritas, notas } = estado; guardar(CHAVE, JSON.stringify({ vistas, ultima, recente, favoritas, notas })); return; }
  pendente = juntar(pendente, m);
  if (modo === "conta") { por({ salvamento: "salvando" }); clearTimeout(relogio); relogio = setTimeout(enviar, 900); }
};

/** Envia o que falta. É chamado sozinho pouco depois de cada mudança e ao sair da página. */
export async function enviar() {
  clearTimeout(relogio);
  if (!conta || !Object.keys(pendente).length) return;
  const { uid, servico } = conta, m = pendente;
  pendente = {};
  try {
    await servico.gravar(uid, { so: m });
    if (conta?.uid === uid && !Object.keys(pendente).length) por({ salvamento: "salvo" });
  } catch {
    if (conta?.uid !== uid) return;
    pendente = juntar(m, pendente);
    por({ salvamento: "erro" });
  }
}
addEventListener("pagehide", () => void enviar());
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") void enviar(); });
addEventListener("online", () => void enviar());
addEventListener("storage", (e) => { if (modo === "local" && e.key === CHAVE) por(normalizar(local())); });

export function semConta() {
  conta?.parar(); conta = null; clearTimeout(relogio);
  const guardado = modo === "espera" ? pendente : {};
  pendente = {}; modo = "local";
  por({ ...normalizar(local()), curso: "", carregado: true, salvamento: "salvo", temLocal: false });
  if (Object.keys(guardado).length) mudar(guardado);
}
export function comConta(uid: string, servico: Servico) {
  if (conta?.uid === uid) return;
  conta?.parar(); clearTimeout(relogio);
  if (modo === "conta") pendente = {};
  if (modo === "local") pendente = {};
  modo = "conta";
  por({ ...aplicar(VAZIO, pendente), curso: "", carregado: false, salvamento: "salvo", temLocal: temAlgo(normalizar(local())) && pegar(CHAVE_NAO) !== uid });
  const chegou = (d: Dados) => {
    if (conta?.uid !== uid) return;
    const primeira = !estado.carregado;
    por({ ...aplicar(normalizar(d.so), pendente), curso: typeof d.curso === "string" ? d.curso : "", carregado: true });
    if (primeira) void enviar();
  };
  conta = { uid, servico, parar: () => {} };
  conta.parar = servico.ouvir(uid, chegou, () => { if (conta?.uid === uid) por({ salvamento: "erro" }); });
}
/** Antes de sair ou excluir: para de ouvir e esquece o que era da conta. */
export function soltarConta() { conta?.parar(); conta = null; pendente = {}; clearTimeout(relogio); }

export const acoes = {
  visitar(aula: number, etapa: number) {
    if (estado.vistas[aula]?.includes(etapa) && estado.ultima[aula] === etapa && estado.recente === aula) return;
    mudar({ vistas: { [aula]: [etapa] }, ultima: { [aula]: etapa }, recente: aula });
  },
  concluir: (aula: number, total: number) => mudar({ vistas: { [aula]: Array.from({ length: total }, (_, i) => i) } }),
  favoritar: (aula: number) => mudar({ favoritas: { [aula]: !estado.favoritas[aula] } }),
  anotar: (aula: number, texto: string) => mudar({ notas: { [aula]: texto } }),
  tema(tema: Tema) { guardar(CHAVE_TEMA, tema); por({ tema }); },
  trazerLocal() { mudar(trazer(estado, normalizar(local()))); guardar(CHAVE, null); por({ temLocal: false }); },
  naoTrazer() { if (conta) guardar(CHAVE_NAO, conta.uid); por({ temLocal: false }); },
  async curso(curso: string) { if (!conta) return; await conta.servico.gravar(conta.uid, { curso }); por({ curso }); },
};
export const progresso = porcento;
