import { useState } from "react";
import { Botoes } from "../componentes/pecas";
import { segundos } from "./logica-codigo";

// Velocidades máximas citadas em Tanenbaum e Bos (2016), seção 1.3.5, em gigabits por segundo.
const VIAS: [string, number][] = [["USB 2.0", 0.48], ["USB 3.0", 5], ["PCIe 2.0, 16 faixas", 64], ["PCIe 3.0, 16 faixas", 128]];
const ARQ: [string, number][] = [["Uma foto (5 MB)", 0.005], ["Um filme (10 GB)", 10], ["Um backup (500 GB)", 500]];
const ler = (s: number) => (s < 1 ? `${(s * 1000).toLocaleString("pt-BR", { maximumFractionDigits: s < 0.01 ? 1 : 0 })} ms` : s < 90 ? `${s.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} s` : s < 5400 ? `${Math.round(s / 60)} min` : `${(s / 3600).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} h`);

export function CorridaDosBarramentos() {
  const [a, setA] = useState(1), max = segundos(ARQ[a][1], VIAS[0][1]);
  return (
    <>
      <Botoes rotulo="Arquivo" opcoes={ARQ.map((x) => x[0])} valor={a} aoMudar={setA} />
      <div className="barras" aria-live="polite">{VIAS.map(([nome, v], i) => { const s = segundos(ARQ[a][1], v); return [<p key={nome}><span>{nome} <small>({v < 1 ? `${v * 1000} Mbps` : `${v} Gbps`})</small></span><b>{ler(s)}</b></p>, <i key={`b${i}`}><b className={i ? "k1" : "k2"} style={{ width: `max(4px, ${(s / max) * 100}%)` }} /></i>]; })}</div>
    </>
  );
}
