import { describe, expect, it } from "vitest";
import { acessar, tempoMedio } from "./logica-cache";
import { resumir, simular, type Programa } from "./logica-multiprogramacao";
import { ciclosCom, ciclosSem, agendar } from "./logica-pipeline";
import { DEFEITOS, segundos, tempoCompilado, tempoInterpretado } from "./logica-codigo";
import { memoriaEditor, rodizio, transmitir, usoDaCpu } from "./logica-concorrencia";
import { lerBloco, usoUtil } from "./logica-es";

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

describe("entrada e saída", () => {
  it("libera a CPU cada vez mais", () => {
    expect((["espera", "interrupcao", "dma"] as const).map((m) => usoUtil(lerBloco(m)))).toEqual([0, 71, 89]);
  });
  it("no DMA, a CPU só trabalha para a E/S no começo e no fim", () => {
    const t = lerBloco("dma");
    expect(t.flatMap((x, i) => (x.cpu === "util" ? [] : [i]))).toEqual([0, t.length - 1]);
  });
});

describe("pipeline", () => {
  it("segue as fórmulas", () => {
    for (const k of [3, 5] as const) for (const n of [2, 5, 10]) {
      expect(agendar(n, k, "sem").total).toBe(ciclosSem(n, k));
      expect(agendar(n, k, "com").total).toBe(ciclosCom(n, k));
    }
    expect([ciclosSem(10, 5), ciclosCom(10, 5)]).toEqual([50, 14]);
  });
  it("perde ciclos quando há desvio", () => {
    expect(agendar(5, 3, "desvio")).toEqual({ inicio: [0, 1, 4, 5, 6], perda: 2, total: 9 });
    expect(agendar(5, 5, "desvio").total).toBe(12);
  });
});

describe("caminho do código", () => {
  it("cada defeito aparece em uma fase", () => expect(DEFEITOS.map((d) => d.para)).toEqual([-1, 1, 2, 3, 4]));
  it("compilar compensa a partir da terceira execução", () => {
    expect(tempoCompilado(2)).toBeGreaterThan(tempoInterpretado(2));
    expect(tempoCompilado(3)).toBeLessThan(tempoInterpretado(3));
  });
  it("calcula o tempo de cópia", () => {
    expect(segundos(10, 5)).toBe(16);
    expect(segundos(10, 0.48)).toBeCloseTo(166.7, 1);
  });
});

describe("concorrência", () => {
  it("dois núcleos terminam na metade do tempo", () => {
    const um = rodizio(3, 4, 1), dois = rodizio(3, 4, 2);
    expect([um.length, dois.length]).toEqual([12, 6]);
    expect(Math.max(...um.map((x) => x.length))).toBe(1);
    for (const t of dois) expect(new Set(t).size).toBe(t.length);
  });
  it("mais programas na memória ocupam mais a CPU", () => {
    expect(Math.round(usoDaCpu(1, 0.8) * 100)).toBe(20);
    expect(Math.round(usoDaCpu(10, 0.8) * 100)).toBe(89);
  });
  it("um buffer maior trava menos e demora mais para começar", () => {
    const r = [1, 4, 6].map((c) => { const t = transmitir(c); return [t.findIndex((x) => x.toca), t.filter((x) => x.travou).length]; });
    expect(r[0][1]).toBeGreaterThan(r[1][1]); expect(r[1][1]).toBeGreaterThan(r[2][1]); expect(r[2][1]).toBe(0);
    expect(r[0][0]).toBeLessThan(r[1][0]); expect(r[1][0]).toBeLessThan(r[2][0]);
    for (const c of [1, 4, 6]) expect(transmitir(c).filter((x) => x.toca).length).toBe(16);
  });
  it("código reentrante economiza memória", () => expect([memoriaEditor(40, false), memoriaEditor(40, true)]).toEqual([8000, 2150]));
});
