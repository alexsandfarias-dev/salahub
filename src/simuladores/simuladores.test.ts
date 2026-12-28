import { describe, expect, it } from "vitest";
import { acessar, tempoMedio } from "./logica-cache";
import { resumir, simular, type Programa } from "./logica-multiprogramacao";

const P: Programa[] = [{ nome: "Planilha", trechos: [["cpu", 2], ["es", 4], ["cpu", 2]] }, { nome: "Navegador", trechos: [["cpu", 3], ["es", 3], ["cpu", 2]] }];

describe("multiprogramação", () => {
  it("leva 16 tempos sem alternar e 10 alternando", () => {
    expect(resumir(simular(P, false))).toEqual({ fim: 16, uso: 9, pct: 56 });
    expect(resumir(simular(P, true))).toEqual({ fim: 10, uso: 9, pct: 90 });
  });
  it("nunca põe dois programas na CPU ao mesmo tempo", () => {
    const t = simular(P, true).filter((x) => x.tipo === "cpu").map((x) => x.tempo);
    expect(new Set(t).size).toBe(t.length);
  });
});

describe("cache", () => {
  const acertos = (e: number[]) => acessar(e).filter((x) => x.acerto).length;
  it("aproveita a localidade espacial e a temporal", () => {
    expect(acertos([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])).toBe(9);
    expect(acertos([4, 5, 20, 4, 5, 20, 4, 5, 20, 4, 5, 20])).toBe(10);
    expect(acertos([0, 16, 32, 48, 4, 20, 36, 52, 8, 24, 40, 56])).toBe(0);
  });
  it("tira o bloco usado há mais tempo", () => {
    expect(acessar([0, 4, 8, 12, 0, 16]).at(-1)!.posicoes).toEqual([0, 4, 2, 3]);
  });
  it("calcula o tempo médio", () => {
    expect(tempoMedio(80, 4, 104)).toBe(24);
    expect(tempoMedio(95, 2, 102)).toBe(7);
  });
});
