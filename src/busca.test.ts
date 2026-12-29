import { expect, it } from "vitest";
import { buscar } from "./busca";
import { so } from "./dados/so";
import { ehAula } from "./tipos";

const base = so.aulas.filter(ehAula).map((aula) => ({ aula, etapas: [{ t: "Simulador: memória cache", corpo: null }].slice(0, aula.n === 2 ? 1 : 0) }));
const nums = (q: string) => buscar(base, q).map((x) => x.aula.n);

it("ignora acentos e maiúsculas", () => { expect(nums("SEMAFOROS")).toEqual(nums("semáforos")); expect(nums("semaforos")).toContain(10); });
it("leva direto à etapa", () => expect(buscar(base, "cache")[0]).toMatchObject({ etapa: 0, trecho: "Simulador: memória cache" }));
it("não traz nada para busca vazia", () => expect(nums("  ")).toEqual([]));
