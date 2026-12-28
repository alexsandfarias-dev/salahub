import { useState } from "react";
import { Botoes, Rodar, usePassos } from "../componentes/pecas";
import { resumir, simular, type Programa } from "./logica-multiprogramacao";

const PROGRAMAS: Programa[] = [{ nome: "Planilha", trechos: [["cpu", 2], ["es", 4], ["cpu", 2]] }, { nome: "Navegador", trechos: [["cpu", 3], ["es", 3], ["cpu", 2]] }];
const CASOS = [false, true].map((alternar) => { const ev = simular(PROGRAMAS, alternar); return { ev, ...resumir(ev) }; });
const COLUNAS = CASOS[0].fim;

export function Multiprogramacao() {
  const [m, setM] = useState(0);
  const { ev, fim, uso } = CASOS[m];
  const sim = usePassos(fim, 430), k = sim.passo;
  const usados = ev.filter((x) => x.tipo === "cpu" && x.tempo <= k).length;
  const agora = ev.find((x) => x.tempo === k && x.tipo === "cpu");
  const texto = sim.estado === "parado" ? "Cada quadrado é uma unidade de tempo."
    : sim.estado === "rodando" ? (agora ? `A CPU está com: ${PROGRAMAS[agora.programa].nome}.` : "A CPU está parada, esperando a E/S.")
    : m ? `Terminou em ${fim} unidades. Enquanto um espera, o outro calcula.` : `Terminou em ${fim} unidades. A CPU ficou parada em ${fim - uso} delas.`;
  return (
    <>
      <Botoes rotulo="Tipo de sistema" opcoes={["Monoprogramável", "Multiprogramável"]} valor={m} aoMudar={(i) => { setM(i); sim.zerar(); }} />
      <div className="cpu tl">
        {PROGRAMAS.map((p, i) => (
          <div className="raia" key={p.nome}><b>{p.nome}</b><div>
            {Array.from({ length: COLUNAS }, (_, t) => { const x = ev.find((y) => y.tempo === t && y.programa === i); return <i key={t} className={x ? `${x.tipo === "cpu" ? `p${i}` : "es"} ${t <= k ? "on" : ""}` : ""}>{x ? (x.tipo === "cpu" ? "CPU" : "E/S") : ""}</i>; })}
          </div></div>
        ))}
      </div>
      <div className="nums"><div><b>{k + 1}</b><span>unidades de tempo</span></div><div><b>{k < 0 ? 0 : Math.round((usados / (k + 1)) * 100)}%</b><span>de uso da CPU</span></div></div>
      <Rodar sim={sim} texto={texto} />
    </>
  );
}
