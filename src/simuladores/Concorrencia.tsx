import { useState } from "react";
import { Botoes, Rodar, usePassos } from "../componentes/pecas";
import { rodizio, usoDaCpu } from "./logica-concorrencia";

const PROG = ["Editor", "Música", "Download"];

export function Concorrencia() {
  const [m, setM] = useState(0), t = rodizio(3, 4, m + 1), sim = usePassos(t.length, 520), k = sim.passo;
  const agora = k >= 0 ? t[k].map((i) => PROG[i]).join(" e ") : "";
  return (
    <>
      <Botoes rotulo="Núcleos" opcoes={["1 núcleo", "2 núcleos"]} valor={m} aoMudar={(i) => { setM(i); sim.zerar(); }} />
      <div className="cpu tl es12">{PROG.map((p, i) => <div className="raia" key={p}><b>{p}</b><div>{Array.from({ length: 12 }, (_, c) => { const n = c <= k ? (t[c]?.indexOf(i) ?? -1) : -1; return <i key={c} className={n >= 0 ? `on ${n ? "p2" : "p0"}` : ""}>{n >= 0 && n + 1}</i>; })}</div></div>)}</div>
      <ul className="legenda"><li><i className="k1" />1: núcleo 1</li>{m === 1 && <li><i className="k3" />2: núcleo 2</li>}</ul>
      <div className="nums"><div><b>{m + 1}</b><span>{m ? "programas executando no mesmo instante" : "programa executando a cada instante"}</span></div><div><b>{k + 1}</b><span>tempos</span></div></div>
      <Rodar sim={sim} texto={sim.estado === "rodando" ? `Executando agora: ${agora}.` : sim.estado === "fim" ? (m ? "Concorrência e paralelismo: há dois programas executando ao mesmo tempo." : "Concorrência sem paralelismo: todos avançam, mas um de cada vez.") : "Os três programas estão abertos. Quem executa a cada instante?"} />
    </>
  );
}

export function UsoDaCpu() {
  const [n, setN] = useState(1), [e, setE] = useState(1), p = [0.5, 0.8][e], pct = Math.round(usoDaCpu(n, p) * 100);
  return (
    <>
      <Botoes rotulo="Tempo esperando" opcoes={["Esperam E/S 50% do tempo", "Esperam E/S 80% do tempo"]} valor={e} aoMudar={setE} />
      <label htmlFor="qtdp">Programas na memória: <b>{n}</b></label><input id="qtdp" type="range" min="1" max="15" value={n} onChange={(x) => setN(Number(x.target.value))} />
      <div className="colunas" aria-hidden="true">{Array.from({ length: 15 }, (_, i) => <i key={i} className={i + 1 === n ? "viva" : i < n ? "foi" : ""} style={{ height: `${usoDaCpu(i + 1, p) * 100}%` }} />)}</div>
      <div className="nums"><div aria-live="polite"><b>{pct}%</b><span>de uso da CPU</span></div><div><b>{100 - pct}%</b><span>do tempo parada</span></div></div>
      <p className="conta">Uso da CPU = 1 − {p.toLocaleString("pt-BR")}<sup>{n}</sup>. A CPU só para quando todos esperam ao mesmo tempo.</p>
    </>
  );
}
