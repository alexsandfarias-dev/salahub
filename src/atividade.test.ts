import { expect, it } from "vitest";
import { aberta, passou, pendente, podeLiberar, type Nota } from "./atividade";
import { ATIVIDADES } from "./dados/atividades";

const n = (melhor: number): Nota => ({ nota: melhor, melhor, tentativas: 1, em: null });
it("6,0 passa e 5,0 não", () => expect([passou(n(6)), passou(n(5)), passou(undefined)]).toEqual([true, false, false]));
it("só abre a aula seguinte com a nota da anterior", () => {
  expect([1, 2, 3].map((a) => aberta(a, {}))).toEqual([true, false, false]);
  expect([1, 2, 3].map((a) => aberta(a, { 1: n(8) }))).toEqual([true, true, false]);
  expect(aberta(3, { 2: n(10) })).toBe(false);
  expect(pendente(4, { 1: n(8), 2: n(5) })).toBe(2);
});
it("a liberação à mão abre só até a aula escolhida", () => {
  expect([2, 3].map((a) => aberta(a, { 1: n(4) }, 2))).toEqual([true, false]);
  expect(aberta(3, { 2: n(7) }, 2)).toBe(true);
  expect(pendente(5, { 1: n(4) }, 2)).toBe(2);
});
it("o administrador só libera quem faltou ou não alcançou a nota", () => {
  const datas = [15, 22, 28].map((d) => new Date(2027, 1, d)), em = (d: number) => new Date(2027, 1, d, 20);
  expect(podeLiberar({}, 1, datas, em(15))).toBeNull();
  expect(podeLiberar({}, 1, datas, em(16))).toBe(2);
  expect(podeLiberar({ 1: n(5) }, 1, datas, em(1))).toBe(2);
  expect(podeLiberar({ 1: n(6) }, 1, datas, em(16))).toBeNull();
  expect(podeLiberar({ 1: n(5) }, 2, datas, em(16))).toBeNull();
  expect(podeLiberar({ 1: n(9), 2: n(9), 3: n(2) }, 1, datas, em(28))).toBeNull();
});
it("cada atividade tem 10 perguntas com 4 opções diferentes", () => {
  for (const qs of Object.values(ATIVIDADES)) { expect(qs).toHaveLength(10); for (const q of qs) expect(new Set(q.o).size).toBe(4); }
});
