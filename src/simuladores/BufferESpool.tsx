import { Printer } from "lucide-react";
import { useState } from "react";
import { Botoes, Rodar, usePassos } from "../componentes/pecas";
import { memoriaEditor, transmitir } from "./logica-concorrencia";

const CAP = [1, 4, 6];
export function BufferDeVideo() {
  const [m, setM] = useState(0), t = transmitir(CAP[m]), sim = usePassos(t.length, 330), k = sim.passo, q = t[Math.max(k, 0)];
  const visto = t.slice(0, k + 1), travou = visto.filter((x) => x.travou).length, espera = t.findIndex((x) => x.toca);
  return (
    <>
      <Botoes rotulo="Tamanho do buffer" opcoes={["Buffer de 1 quadro", "Buffer de 4", "Buffer de 6"]} valor={m} aoMudar={(i) => { setM(i); sim.zerar(); }} />
      <div className="fluxo" aria-hidden="true"><b>Internet</b><span className={k >= 0 && q.chega ? "chega" : ""}>{k >= 0 ? (q.chega ? `+${q.chega}` : "sem sinal") : ""}</span><div className="tanque">{Array.from({ length: CAP[m] }, (_, i) => <i key={i} className={k >= 0 && i < q.guardado ? "cheio" : ""} />)}</div><span>{k >= 0 && q.toca ? "−1" : ""}</span><b className={k >= 0 && q.travou ? "parou" : ""}>{k >= 0 && q.travou ? "Travou" : k >= 0 && q.toca ? "Tocando" : "Vídeo"}</b></div>
      <div className="cpu tl es30"><div className="raia"><b>Vídeo</b><div>{Array.from({ length: 30 }, (_, i) => { const x = visto[i]; return <i key={i} className={!x ? "" : x.toca ? "on p0" : x.travou ? "on falhou" : "on es"} />; })}</div></div></div>
      <ul className="legenda"><li><i className="k1" />Tocando</li><li><i className="kf" />Travado</li><li><i className="kh" />Enchendo o buffer</li></ul>
      <div className="nums"><div><b>{sim.estado === "fim" ? espera : "–"}</b><span>{espera === 1 && sim.estado === "fim" ? "tempo" : "tempos"} até começar</span></div><div><b>{travou}</b><span>tempos travado</span></div></div>
      <Rodar sim={sim} texto={sim.estado === "fim" ? (travou ? "A rede oscilou, e não havia quadros guardados para cobrir a falta." : "Demorou mais para começar, mas tocou sem parar.") : "A internet chega aos trancos. O vídeo precisa de 1 quadro por tempo."} />
    </>
  );
}

const ORDEM = [0, 1, 0, 2, 1, 2, 0, 1, 2], DOCS = ["Prova", "Boleto", "Relatório"];
export function Impressora() {
  const [m, setM] = useState(0), sim = usePassos(9, 480), k = sim.passo;
  const vez = [0, 0, 0], linhas = ORDEM.map((d) => ({ d, n: ++vez[d] })), papel = m ? [...linhas].sort((a, b) => a.d - b.d) : linhas;
  return (
    <>
      <Botoes rotulo="Impressão" opcoes={["Direto na impressora", "Com spooling"]} valor={m} aoMudar={(i) => { setM(i); sim.zerar(); }} />
      <div className="impr">
        <div><h3>Os programas enviam</h3><ol className="linhas">{linhas.map((x, i) => <li key={i} className={i <= k ? `d${x.d}` : ""}>{i <= k && `${DOCS[x.d]}, linha ${x.n}`}</li>)}</ol></div>
        <div><h3><Printer size={22} aria-hidden="true" /> Sai no papel</h3>{m && sim.estado !== "fim" ? <p className="lead">{k < 0 ? "Nada ainda." : "Cada documento está sendo guardado em um arquivo no disco."}</p> : <ol className="linhas folha">{papel.map((x, i) => <li key={i} className={`${m || i <= k ? `d${x.d}` : ""} ${m && i % 3 === 0 && i ? "corte" : ""}`}>{(m || i <= k) && `${DOCS[x.d]}, linha ${x.n}`}</li>)}</ol>}</div>
      </div>
      <Rodar sim={sim} texto={sim.estado === "fim" ? (m ? "Um documento inteiro de cada vez. E nenhum programa precisou esperar a impressora." : "As linhas saíram misturadas. Ninguém aproveita esta folha.") : "Três programas imprimem ao mesmo tempo."} />
    </>
  );
}

interface P { quem: string; total: string; texto: string }
const COMUM: P[] = [
  { quem: "Caixa 1", total: "0", texto: "O caixa 1 começa a somar 10 + 20 e zera o total." },
  { quem: "Caixa 1", total: "10", texto: "Soma o primeiro valor: 10." },
  { quem: "Caixa 2", total: "0", texto: "Interrupção! O caixa 2 usa a mesma rotina para somar 5 + 5 e zera o mesmo total." },
  { quem: "Caixa 2", total: "10", texto: "O caixa 2 termina: 5 + 5 = 10. Certo para ele." },
  { quem: "Caixa 1", total: "30", texto: "O caixa 1 continua com o total que encontrou, 10, e soma 20. Deu 30, por sorte!" },
];
const AZAR: P[] = [
  { quem: "Caixa 1", total: "0", texto: "O caixa 1 começa a somar 10 + 20 e zera o total." },
  { quem: "Caixa 1", total: "10", texto: "Soma o primeiro valor: 10." },
  { quem: "Caixa 2", total: "0", texto: "Interrupção! O caixa 2 usa a mesma rotina para somar 3 + 4 e zera o mesmo total." },
  { quem: "Caixa 2", total: "7", texto: "O caixa 2 termina: 3 + 4 = 7. Certo para ele." },
  { quem: "Caixa 1", total: "27", texto: "O caixa 1 volta e soma 20 ao que encontrou. Resultado: 27, em vez de 30." },
];
const PROPRIO: P[] = [
  { quem: "Caixa 1", total: "caixa 1: 0", texto: "O caixa 1 começa a somar 10 + 20 em um total só seu." },
  { quem: "Caixa 1", total: "caixa 1: 10", texto: "Soma o primeiro valor: 10." },
  { quem: "Caixa 2", total: "caixa 1: 10 | caixa 2: 0", texto: "Interrupção! O caixa 2 usa a mesma rotina, mas com outro total." },
  { quem: "Caixa 2", total: "caixa 1: 10 | caixa 2: 7", texto: "O caixa 2 termina: 3 + 4 = 7." },
  { quem: "Caixa 1", total: "caixa 1: 30", texto: "O caixa 1 volta, encontra os seus 10 e soma 20. Resultado: 30." },
];
const VERSOES: [string, P[]][] = [["Total compartilhado", AZAR], ["Um total para cada um", PROPRIO], ["Compartilhado, em dia de sorte", COMUM]];
export function Reentrancia() {
  const [m, setM] = useState(0), [k, setK] = useState(0), p = VERSOES[m][1], q = p[k], fim = k === p.length - 1;
  return (
    <>
      <Botoes rotulo="Versão da rotina" opcoes={VERSOES.map((x) => x[0])} valor={m} aoMudar={(i) => { setM(i); setK(0); }} />
      <div className="regs"><div><span>Quem está executando a rotina</span><b>{q.quem}</b></div><div><span>Total</span><b>{q.total}</b></div></div>
      <p className="conta mt-3.5" aria-live="polite">{k + 1}. {q.texto}</p>
      <button className="bt" onClick={() => setK(fim ? 0 : k + 1)}>{fim ? "Recomeçar" : "Próximo passo"}</button>
    </>
  );
}

export function MemoriaDoEditor() {
  const [n, setN] = useState(40), a = memoriaEditor(n, false), b = memoriaEditor(n, true), f = (x: number) => `${x.toLocaleString("pt-BR")} KB`;
  return (
    <>
      <label htmlFor="usu">Pessoas com o mesmo editor aberto: <b>{n}</b></label><input id="usu" type="range" min="1" max="60" value={n} onChange={(e) => setN(Number(e.target.value))} />
      <div className="barras"><p><span>Uma cópia do código por pessoa: {n} × 200 KB</span><b>{f(a)}</b></p><i><b className="k2" style={{ width: `${(a / 12000) * 100}%` }} /></i><p><span>Código compartilhado: 150 + {n} × 50 KB</span><b>{f(b)}</b></p><i><b className="k1" style={{ width: `${(b / 12000) * 100}%` }} /></i></div>
    </>
  );
}
