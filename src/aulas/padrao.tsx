import { LinkLivro, Lista } from "../componentes/pecas";
import { so } from "../dados/so";
import type { Aula, Etapa } from "../tipos";

const frases = (t: string) => t.match(/.+?[.!?](?=\s|$)/g)?.map((x) => x.trim()) ?? [t];

/** Aula em etapas, só com texto, exemplos e exercícios. */
export const montar = (a: Aula): Etapa[] => [
  { t: "O que você vai aprender", corpo: <><h2>Ao final desta aula, você será capaz de</h2><Lista className="metas" itens={a.objetivos} /></> },
  ...a.oc.map((o) => ({
    t: o.titulo,
    corpo: <><h2>{o.titulo}</h2>{frases(o.texto).map((p, i) => <p key={i} className={i ? "fr" : "def"}>{p}</p>)}<h3>Nesta parte</h3><Lista className="tops" itens={o.topicos} /></>,
  })),
  { t: "Exemplos do dia a dia", corpo: <><h2>Onde isso aparece no dia a dia</h2><Lista className="cart" itens={a.exemplos} /></> },
  { t: "Exercícios", corpo: <><h2>Agora é com você</h2><Lista ordem className="disc" itens={a.exercicios} /></> },
  {
    t: "Resumo",
    corpo: <><h2>O que revisar desta aula</h2>{a.oc.map((o) => <div key={o.num}><h3>{o.titulo}</h3><Lista className="tops" itens={o.topicos} /></div>)}<h3>Para ler mais</h3><p>{a.leitura} <LinkLivro url={so.livro} /></p><Lista className="refs" itens={so.referencias} /></>,
  },
];
