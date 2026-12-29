// Atividade obrigatória de cada aula: só lógica, com testes. Quem corrige e guarda a nota é o banco (firestore.rules).
export const MINIMA = 6;
/** Minutos entre uma tentativa e outra. O mesmo valor está em firestore.rules. */
export const ESPERA = 5;

/** "nota" vale -1 enquanto a tentativa não foi corrigida. "melhor" decide se a próxima aula abre. */
export interface Nota { nota: number; melhor: number; tentativas: number; em: Date | null }
export type Notas = Record<number, Nota>;

export const passou = (n: Nota | undefined) => (n?.melhor ?? 0) >= MINIMA;
/** A primeira aula é livre. As outras abrem quando a anterior tem a nota mínima, o que também segura o próximo módulo.
    "ate" é a última aula que o administrador abriu à mão para a pessoa. */
export const aberta = (aula: number, notas: Notas, ate = 1): boolean => aula <= Math.max(1, ate) || (passou(notas[aula - 1]) && aberta(aula - 1, notas, ate));
/** A aula aberta mais adiante, antes desta: é a que falta concluir. */
export const pendente = (aula: number, notas: Notas, ate = 1) => { let n = Math.max(1, aula - 1); while (n > 1 && !aberta(n, notas, ate)) n--; return n; };
/** A aula que o administrador pode abrir à mão: só para quem tentou e não alcançou a nota, ou perdeu a data da aula. */
export const podeLiberar = (notas: Notas, ate: number, datas: Date[], hoje: Date): number | null => {
  const atual = pendente(datas.length + 1, notas, ate), n = notas[atual], dia = datas[atual - 1];
  if (atual >= datas.length || passou(n) || !dia) return null;
  return (n && n.nota >= 0) || hoje.getTime() >= dia.getTime() + 864e5 ? atual + 1 : null;
};
export const liberaEm = (n: Nota | undefined) => (n?.em ? n.em.getTime() + ESPERA * 60000 : 0);
export const mostrar = (n: number) => n.toLocaleString("pt-BR", { minimumFractionDigits: 1 });
export const misturar = <T,>(x: T[]): T[] => { const r = [...x]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j]!, r[i]!]; } return r; };
