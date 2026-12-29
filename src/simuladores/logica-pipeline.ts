export const ESTAGIOS = { 3: ["Buscar", "Decodificar", "Executar"], 5: ["Buscar", "Decodificar", "Ler operandos", "Executar", "Gravar"] } as const;
export type Qtd = 3 | 5;
export type ModoP = "sem" | "com" | "desvio";
/** Em "desvio", a segunda instrução muda o caminho do programa. A CPU só descobre isso no estágio Executar. */
export function agendar(n: number, k: Qtd, modo: ModoP) {
  const perda = modo === "desvio" ? (ESTAGIOS[k] as readonly string[]).indexOf("Executar") : 0;
  const inicio = Array.from({ length: n }, (_, i) => (modo === "sem" ? i * k : i + (i >= 2 ? perda : 0)));
  return { inicio, perda, total: inicio[n - 1] + k };
}
export const ciclosSem = (n: number, k: number) => n * k;
export const ciclosCom = (n: number, k: number) => k + n - 1;
