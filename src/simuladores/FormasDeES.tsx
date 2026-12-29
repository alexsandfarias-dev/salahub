import { useState } from "react";
import { Botoes, Rodar, usePassos } from "../componentes/pecas";
import { lerBloco, usoUtil, type Cpu, type Modo } from "./logica-es";

const MODOS: [Modo, string, string][] = [
  ["espera", "Espera ocupada", "A CPU pergunta sem parar: “já terminou?”. Não sobra tempo para mais nada."],
  ["interrupcao", "Interrupção", "A CPU faz outra coisa e é avisada a cada palavra, mas ainda copia uma por uma."],
  ["dma", "DMA", "A CPU dá a ordem e só volta no fim. O controlador de DMA leva os dados para a memória."],
];
const SIGLA: Record<Cpu, string> = { comando: "O", pergunta: "?", copia: "C", util: "", fim: "I" };
const CPU: Record<Cpu, string> = { comando: "A CPU dá a ordem ao controlador.", pergunta: "A CPU pergunta se o dado chegou.", copia: "A CPU copia uma palavra para a memória.", util: "A CPU executa outro programa.", fim: "Uma única interrupção avisa que o bloco inteiro chegou." };

export function FormasDeES() {
  const [m, setM] = useState(0), [modo, , resumo] = MODOS[m];
  const t = lerBloco(modo), sim = usePassos(t.length, 380), p = sim.passo, visto = t.slice(0, p + 1);
  const cor = (c: Cpu) => (c === "util" ? "p1" : c === "pergunta" ? "es" : "p0");
  return (
    <>
      <Botoes rotulo="Forma de E/S" opcoes={MODOS.map((x) => x[1])} valor={m} aoMudar={(i) => { setM(i); sim.zerar(); }} />
      <div className="cpu tl es18">
        <div className="raia"><b>CPU</b><div>{t.map((x, i) => <i key={i} className={i <= p ? `on ${cor(x.cpu)}` : ""}>{i <= p && SIGLA[x.cpu]}</i>)}</div></div>
        <div className="raia"><b>Disco</b><div>{t.map((x, i) => <i key={i} className={i <= p && x.disp !== "parado" ? `on ${x.disp === "le" ? "p3" : "p2"}` : ""}>{i <= p && x.disp === "transfere" && "→"}</i>)}</div></div>
      </div>
      <ul className="legenda"><li><i className="k2" />Outro programa</li><li><i className="k1" />O: ordem, C: cópia, I: interrupção</li><li><i className="kh" />?: pergunta</li><li><i className="k4" />Disco lendo</li><li><i className="k3" />→: dado a caminho da memória</li></ul>
      <div className="nums"><div><b>{visto.filter((x) => x.cpu === "util").length}</b><span>tempos livres para outros programas</span></div><div><b>{sim.estado === "fim" ? `${usoUtil(t)}%` : "–"}</b><span>da CPU aproveitada</span></div></div>
      <Rodar sim={sim} texto={sim.estado === "rodando" ? CPU[t[p].cpu] : resumo} />
    </>
  );
}
