import { expect, it } from "vitest";
import { completa, cruzar, lerFicha, lerLista } from "./turma";

it("lê nome e e-mail em vários formatos", () => {
  expect(lerLista("Ana Souza; Ana.Souza@Fametro.edu.br\n20261234\tBeto Lima\tbeto@x.com\nCarla Dias <carla@x.com>\ndudu@x.com").alunos).toEqual([
    { email: "ana.souza@fametro.edu.br", nome: "Ana Souza" }, { email: "beto@x.com", nome: "Beto Lima" }, { email: "carla@x.com", nome: "Carla Dias" }, { email: "dudu@x.com", nome: "" },
  ]);
});
it("aceita vários e-mails na mesma linha", () => expect(lerLista("a@x.com, b@x.com; c@x.com").alunos.map((x) => x.email)).toEqual(["a@x.com", "b@x.com", "c@x.com"]));
it("junta repetidos e guarda o nome", () => expect(lerLista("Ana, a@x.com\nA@X.com").alunos).toEqual([{ email: "a@x.com", nome: "Ana" }]));
it("avisa as linhas sem e-mail", () => expect(lerLista("Nome\tE-mail\nAna")).toEqual({ alunos: [], semEmail: ["Nome\tE-mail", "Ana"] }));

it("cruza a turma com os cadastros", () => {
  const c = (email: string, nome: string, confirmado = true) => ({ uid: email, email, nome, confirmado, google: false, acesso: null, ficha: lerFicha({ matricula: " 12 ", turno: "Noturno" }) });
  const r = cruzar([{ email: "ana@x.com", nome: "Ana" }, { email: "bia@x.com", nome: "" }, { email: "edu@x.com", nome: "Edu" }], [c("Ana@x.com", "Aninha"), c("bia@x.com", "Bia", false), c("caio@x.com", "Caio"), c("adm@x.com", "Adm")], "adm@x.com");
  expect(r[0].dados).toBe("Matrícula 12, Noturno");
  expect(completa(lerFicha({ matricula: "1", curso: "ADS", turma: "A" }))).toBe(false);
  expect(r.map((p) => [p.nome, p.situacao, p.confirmado])).toEqual([["Caio", "fora", true], ["Ana", "turma", true], ["Bia", "turma", false], ["Edu", "sem-conta", false]]);
});
