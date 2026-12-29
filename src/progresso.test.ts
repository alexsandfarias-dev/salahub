import { expect, test } from "vitest";
import { aplicar, juntar, normalizar, porcento, temAlgo, trazer, VAZIO, type Progresso } from "./progresso";

const p = (x: Partial<Progresso>): Progresso => ({ ...VAZIO, ...x });

test("aceita o formato antigo e descarta o que não é válido", () => {
  const n = normalizar({ vistas: { 1: [0, 2, 2, "x", -1], abc: [1] }, ultima: { 1: 2, 2: "3" }, recente: 1, favoritas: [2], notas: { 1: "oi", 2: 5 }, tema: "escuro" });
  expect(n).toEqual({ vistas: { 1: [0, 2] }, ultima: { 1: 2 }, recente: 1, favoritas: { 2: true }, notas: { 1: "oi" } });
  for (const x of [null, undefined, 3, "a", []]) expect(normalizar(x)).toEqual(VAZIO);
});
test("aplicar soma etapas e não altera o original", () => {
  const a = p({ vistas: { 1: [0] } }), b = aplicar(a, { vistas: { 1: [2, 0], 2: [1] }, favoritas: { 1: false } });
  expect(b.vistas).toEqual({ 1: [0, 2], 2: [1] });
  expect(a.vistas).toEqual({ 1: [0] });
});
test("juntar mantém só os campos que mudaram", () => {
  expect(juntar({ notas: { 1: "a" } }, { notas: { 1: "ab" }, vistas: { 1: [1] } })).toEqual({ notas: { 1: "ab" }, vistas: { 1: [1] } });
  expect(juntar({}, { recente: 0 })).toEqual({ recente: 0 });
});
test("trazer não apaga nada da conta", () => {
  const conta = p({ vistas: { 1: [0] }, ultima: { 1: 5 }, recente: 1, favoritas: { 3: true }, notas: { 1: "da conta", 2: "igual" } });
  const local = p({ vistas: { 1: [3] }, ultima: { 1: 3, 2: 1 }, recente: 2, favoritas: { 3: false, 4: true }, notas: { 1: "do navegador", 2: "igual", 3: "nova" } });
  expect(aplicar(conta, trazer(conta, local))).toEqual({ vistas: { 1: [0, 3] }, ultima: { 1: 5, 2: 1 }, recente: 1, favoritas: { 3: true, 4: true }, notas: { 1: "da conta\n\ndo navegador", 2: "igual", 3: "nova" } });
});
test("progresso só chega a 100 no fim", () => {
  expect(porcento(p({ vistas: { 1: Array.from({ length: 299 }, (_, i) => i) } }), 1, 300)).toBe(99);
  expect(porcento(p({ vistas: { 1: [0, 1, 9] } }), 1, 2)).toBe(100);
  expect(temAlgo(p({ favoritas: { 1: false }, notas: { 1: " " } }))).toBe(false);
});
