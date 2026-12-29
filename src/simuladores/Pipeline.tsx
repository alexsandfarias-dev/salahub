import { useState } from "react";
import { Botoes, Rodar, usePassos } from "../componentes/pecas";
import { agendar, ciclosCom, ciclosSem, ESTAGIOS, type ModoP, type Qtd } from "./logica-pipeline";

const N = 5, MODOS: [ModoP, string][] = [["sem", "Uma por vez"], ["com", "Com pipeline"], ["desvio", "Pipeline com desvio"]];

export function Pipeline() {
  const [m, setM] = useState(0), [k, setK] = useState<Qtd>(3), modo = MODOS[m][0], nomes = ESTAGIOS[k];
  const a = agendar(N, k, modo), sim = usePassos(a.total, 420), c = sim.passo;
  const texto = sim.estado === "fim" ? `${a.total} ciclos para ${N} instruções.${modo === "desvio" ? ` O desvio custou ${a.perda} ciclos.` : ""}` : sim.estado === "rodando" ? `Ciclo ${c + 1}` : modo === "sem" ? "A próxima só começa quando a anterior termina." : modo === "com" ? "A cada ciclo, uma nova instrução entra na linha." : "A instrução 2 muda o caminho do programa. As que já tinham entrado depois dela são descartadas.";
  return (
    <>
      <div className="lin"><Botoes rotulo="Modo" opcoes={MODOS.map((x) => x[1])} valor={m} aoMudar={(i) => { setM(i); sim.zerar(); }} /><Botoes rotulo="Estágios" opcoes={["3 estágios", "5 estágios"]} valor={k === 3 ? 0 : 1} aoMudar={(i) => { setK(i ? 5 : 3); sim.zerar(); }} /></div>
      <div className="rolar" tabIndex={0} role="img" aria-label={`Linha do tempo: ${a.total} ciclos`}>
        <div className="grade" style={{ gridTemplateColumns: `2.2em repeat(${a.total},minmax(26px,58px))` }}>
          {a.inicio.map((ini, i) => [<b key={`n${i}`}>{i + 1}</b>, ...Array.from({ length: a.total }, (_, t) => {
            const e = t - ini, perdido = modo === "desvio" && i === 2 && t >= 2 && t < ini;
            return <i key={`${i}-${t}`} className={t > c ? "" : e >= 0 && e < k ? `on s${e + 1}` : perdido ? "on es" : ""}>{t <= c && (e >= 0 && e < k ? nomes[e][0] : perdido ? "×" : "")}</i>;
          })])}
        </div>
      </div>
      <ul className="legenda">{nomes.map((x, i) => <li key={x}><i className={`s${i + 1}`} />{x[0]}: {x}</li>)}{modo === "desvio" && <li><i className="kh" />×: ciclo perdido</li>}</ul>
      <Rodar sim={sim} texto={texto} />
    </>
  );
}

export function GanhoDoPipeline() {
  const [n, setN] = useState(10), k = 5, sem = ciclosSem(n, k), com = ciclosCom(n, k);
  return (
    <>
      <label htmlFor="qtd">Instruções: <b>{n}</b></label><input id="qtd" type="range" min="1" max="100" value={n} onChange={(e) => setN(Number(e.target.value))} />
      <div className="barras"><p><span>Uma por vez: {n} × {k}</span><b>{sem} ciclos</b></p><i><b className="k4" style={{ width: "100%" }} /></i><p><span>Com pipeline: {k} + {n} − 1</span><b>{com} ciclos</b></p><i><b className="k1" style={{ width: `${(com / sem) * 100}%` }} /></i></div>
      <p className="conta" aria-live="polite">{n === 1 ? "Com uma só instrução, não há ganho: ela passa por todos os estágios do mesmo jeito." : `${(sem / com).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} vezes mais rápido. O limite é ${k} vezes, o número de estágios.`}</p>
    </>
  );
}
