// Leitura de um bloco de 4 palavras. Cada palavra custa 3 tempos do dispositivo e 1 de transferência.
export type Modo = "espera" | "interrupcao" | "dma";
export type Cpu = "comando" | "pergunta" | "copia" | "util" | "fim";
export type Disp = "parado" | "le" | "transfere";
export interface Tempo { cpu: Cpu; disp: Disp }

export function lerBloco(modo: Modo, palavras = 4, leitura = 3): Tempo[] {
  const t: Tempo[] = [{ cpu: "comando", disp: "parado" }];
  for (let p = 0; p < palavras; p++) {
    for (let k = 0; k < leitura; k++) t.push({ cpu: modo === "espera" ? "pergunta" : "util", disp: "le" });
    t.push({ cpu: modo === "dma" ? "util" : "copia", disp: "transfere" });
  }
  if (modo === "dma") t.push({ cpu: "fim", disp: "parado" });
  return t;
}
export const usoUtil = (t: Tempo[]) => Math.round((t.filter((x) => x.cpu === "util").length / t.length) * 100);
