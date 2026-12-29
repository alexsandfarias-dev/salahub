import { BookOpenText, Cog, FileCode, Link, Play, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { Botoes, Nota, usePassos } from "../componentes/pecas";
import { DEFEITOS, FASES, tempoCompilado, tempoInterpretado } from "./logica-codigo";

const ICONES: LucideIcon[] = [FileCode, Cog, Link, BookOpenText, Play];
const SAIDAS = ["main.c e media.c", "main.o e media.o", "notas (executável)", "programa na memória", "resultado na tela"];
const FAZ = ["O programa ainda é texto.", "Traduz cada arquivo em instruções da máquina.", "Junta os arquivos-objeto e as bibliotecas em um executável.", "Coloca o executável na memória e acerta os endereços.", "A CPU busca e executa as instruções."];

export function CaminhoDoCodigo() {
  const [d, setD] = useState(0), def = DEFEITOS[d], fim = def.para < 0 ? 4 : def.para;
  const sim = usePassos(fim + 1, 1300, 500), falhou = sim.estado === "fim" && def.para >= 0;
  return (
    <>
      <Botoes rotulo="Defeito" opcoes={DEFEITOS.map((x) => x.nome)} valor={d} aoMudar={(i) => { setD(i); sim.zerar(); }} />
      <ol className="esteira">{FASES.map((f, i) => { const I = ICONES[i], est = i > sim.passo ? "" : i === sim.passo ? (falhou ? "falha" : sim.estado === "fim" ? "feita" : "viva") : "feita"; return <li key={f} className={est}><I aria-hidden="true" /><b>{f}</b><small>{est === "feita" ? SAIDAS[i] : " "}</small></li>; })}</ol>
      <div className="lin"><button className="bt" disabled={sim.estado === "rodando"} onClick={sim.iniciar}>{sim.estado === "fim" ? "Repetir" : "Construir e executar"}</button><p className="conta" aria-live="polite">{sim.estado === "rodando" ? FAZ[sim.passo] : sim.estado === "parado" ? "Em que fase o problema vai aparecer? Aposte antes de clicar." : ""}</p></div>
      {sim.estado === "fim" && <><pre className="term">{def.mensagem}</pre><Nota titulo={def.para < 0 ? "Funcionou" : `Quem percebeu: ${def.para === 4 ? "você, ao conferir o resultado" : FASES[def.para].toLowerCase()}`}><p>{def.explica}</p></Nota></>}
    </>
  );
}

export function CompiladoOuInterpretado() {
  const [n, setN] = useState(1), c = tempoCompilado(n), i = tempoInterpretado(n), max = tempoInterpretado(12);
  return (
    <>
      <label htmlFor="vezes">O mesmo programa roda <b>{n} {n === 1 ? "vez" : "vezes"}</b></label><input id="vezes" type="range" min="1" max="12" value={n} onChange={(e) => setN(Number(e.target.value))} />
      <div className="barras"><p><span>Compilado: 8 para traduzir + {n} para executar</span><b>{c}</b></p><i><b className="k4" style={{ width: `${(8 / max) * 100}%` }} /><b className="k1" style={{ width: `${(n / max) * 100}%` }} /></i><p><span>Interpretado: {n} × 4, traduzindo enquanto executa</span><b>{i}</b></p><i><b className="k2" style={{ width: `${(i / max) * 100}%` }} /></i></div>
      <p className="conta" aria-live="polite">{c < i ? "Compilar já compensou: a tradução foi feita uma vez só." : "Para poucas execuções, interpretar sai na frente: começa na hora."}</p>
    </>
  );
}
