import { useMemo, useState, type ReactNode } from "react";
import { Botoes, Rodar, usePassos } from "../componentes/pecas";
import { acessar, tempoMedio } from "./logica-cache";

const CAMINHOS: { nome: string; enderecos: number[]; fim: ReactNode }[] = [
  { nome: "Percorrer uma lista", enderecos: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], fim: <>Quem acessa o endereço 0 costuma pedir o 1 em seguida. Como o bloco traz os vizinhos, só o primeiro de cada bloco falha. É a <b>localidade espacial</b>.</> },
  { nome: "Repetir um laço", enderecos: [4, 5, 20, 4, 5, 20, 4, 5, 20, 4, 5, 20], fim: <>Os mesmos endereços voltam várias vezes. Depois da primeira volta, tudo já está na cache. É a <b>localidade temporal</b>.</> },
  { nome: "Saltar pela memória", enderecos: [0, 16, 32, 48, 4, 20, 36, 52, 8, 24, 40, 56], fim: "Cada acesso cai em um bloco novo, longe do anterior. Sem localidade, a cache não consegue ajudar." },
];

export function MemoriaCache() {
  const [m, setM] = useState(0);
  const c = CAMINHOS[m], acessos = useMemo(() => acessar(c.enderecos), [c]);
  const sim = usePassos(acessos.length, 620, 900), x = acessos[sim.passo];
  const ok = acessos.filter((a) => a.acerto).length;
  const texto = sim.estado === "parado" ? "Os números são os endereços que o programa vai pedir."
    : sim.estado === "rodando" ? (x.acerto ? `Endereço ${x.endereco}: acerto, já estava no bloco ${x.bloco}.` : `Endereço ${x.endereco}: falta. O bloco ${x.bloco} vem da RAM.`)
    : <>{ok} acertos em {acessos.length} acessos ({Math.round((ok / acessos.length) * 100)}%). {c.fim}</>;
  return (
    <>
      <Botoes rotulo="Forma de acessar a memória" opcoes={CAMINHOS.map((y) => y.nome)} valor={m} aoMudar={(i) => { setM(i); sim.zerar(); }} />
      <div className="cache">{[0, 1, 2, 3].map((i) => { const b = x?.posicoes[i]; return b === undefined ? <div key={i}><small>vazio</small></div> : <div key={i} className={`cheio ${b === x.bloco ? "foi" : ""}`}><b>Bloco {b}</b><small>endereços {b * 4} a {b * 4 + 3}</small></div>; })}</div>
      <div className="acs" role="group" aria-label="Acessos">{acessos.map((a, i) => { const foi = i <= sim.passo; return <i key={i} className={foi ? (a.acerto ? "h" : "m") : ""}>{a.endereco}<small>{foi ? (a.acerto ? "acerto" : "falta") : "espera"}</small></i>; })}</div>
      <Rodar sim={sim} texto={texto} />
    </>
  );
}

const num = (n: number, casas = 1) => n.toLocaleString("pt-BR", { maximumFractionDigits: casas });

export function TaxaDeAcerto() {
  const [h, setH] = useState(80);
  const t = tempoMedio(h, 4, 104);
  return (
    <>
      <label htmlFor="tx"><b>Taxa de acerto: <output>{h}%</output></b></label>
      <input type="range" id="tx" min="50" max="99" value={h} onChange={(e) => setH(Number(e.target.value))} />
      <div className="nums"><div><b>{num(t)} ns</b><span>de tempo médio por acesso</span></div><div><b>{num(100 / t)} vezes</b><span>mais rápido que buscar sempre na RAM, em 100 ns</span></div></div>
      <pre className="cod text-[1.05em]">{`${num(h / 100, 2)} × 4 + ${num((100 - h) / 100, 2)} × 104 = ${num(t)} ns`}</pre>
    </>
  );
}
