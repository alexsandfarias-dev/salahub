import { useState } from "react";
import { Botoes, Rodar, usePassos } from "../componentes/pecas";

const NOMES = ["Música", "Navegador", "Editor"];
const SEQ = [[0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2], [0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2]];

export function DividirCpu() {
  const [m, setM] = useState(0);
  const sim = usePassos(12, 420, 600), s = SEQ[m];
  const texto = sim.estado === "parado" ? "Cada quadrado é um pedaço do tempo da CPU."
    : sim.estado === "rodando" ? `Tempo ${sim.passo + 1}: a CPU está com ${NOMES[s[sim.passo]]}.`
    : m ? "O Editor começou já no tempo 3. Alternando rápido, os três parecem rodar juntos." : "O Editor só começou no tempo 9. Até lá, ficou sem responder.";
  return (
    <>
      <Botoes rotulo="Forma de dividir" opcoes={["Um de cada vez", "Alternando"]} valor={m} aoMudar={(i) => { setM(i); sim.zerar(); }} />
      <div className="cpu">{NOMES.map((p, i) => <div className="raia" key={p}><b>{p}</b><div>{s.map((x, k) => <i key={k} className={`${x === i ? `p${i}` : ""} ${k <= sim.passo ? "on" : ""}`} />)}</div></div>)}</div>
      <Rodar sim={sim} texto={texto} />
    </>
  );
}
