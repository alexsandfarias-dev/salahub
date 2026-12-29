import { expect, it } from "vitest";
import { lerLista } from "./turma";

it("lê nome e e-mail em vários formatos", () => {
  expect(lerLista("Ana Souza; Ana.Souza@Fametro.edu.br\n20261234\tBeto Lima\tbeto@x.com\nCarla Dias <carla@x.com>\ndudu@x.com").alunos).toEqual([
    { email: "ana.souza@fametro.edu.br", nome: "Ana Souza" }, { email: "beto@x.com", nome: "Beto Lima" }, { email: "carla@x.com", nome: "Carla Dias" }, { email: "dudu@x.com", nome: "" },
  ]);
});
it("aceita vários e-mails na mesma linha", () => expect(lerLista("a@x.com, b@x.com; c@x.com").alunos.map((x) => x.email)).toEqual(["a@x.com", "b@x.com", "c@x.com"]));
it("junta repetidos e guarda o nome", () => expect(lerLista("Ana, a@x.com\nA@X.com").alunos).toEqual([{ email: "a@x.com", nome: "Ana" }]));
it("avisa as linhas sem e-mail", () => expect(lerLista("Nome\tE-mail\nAna")).toEqual({ alunos: [], semEmail: ["Nome\tE-mail", "Ana"] }));
