import { useState } from "react";
import { Nota } from "../componentes/pecas";

const LINHAS = ["função media(notas)", "  soma = 0", "  para cada nota em notas", "    soma = soma + nota", "  devolve soma / 2"];
const PASSOS: [linha: number, nota: string, soma: string, volta: string][] = [
  [0, "–", "–", "–"], [1, "–", "0", "–"], [2, "7", "0", "–"], [3, "7", "7", "–"], [2, "8", "7", "–"], [3, "8", "15", "–"], [2, "9", "15", "–"], [3, "9", "24", "–"], [4, "9", "24", "12"],
];
const DICAS = ["Aqui a função só recebe as notas. Elas chegam certas.", "Começar a soma em zero está certo.", "A repetição passa pelas três notas. Está certa.", "A soma chega a 24, como deveria: 7 + 8 + 9."];

export function Depurador() {
  const [k, setK] = useState(0), [palpite, setPalpite] = useState(-1);
  const [linha, nota, soma, volta] = PASSOS[k], fim = k === PASSOS.length - 1, certo = palpite === 4;
  return (
    <div className="duo topo-al">
      <div>
        <div className="codigo" role="group" aria-label="Clique na linha com defeito">{LINHAS.map((l, i) => <button key={i} className={`${i === linha ? "viva" : ""} ${palpite === i ? (certo ? "certo" : "errado") : ""}`} onClick={() => setPalpite(i)}><span>{i + 1}</span>{l}</button>)}</div>
        <div className="lin mt-3.5"><button className="bt" onClick={() => setK(fim ? 0 : k + 1)}>{fim ? "Voltar ao início" : "Próxima linha"}</button><p className="conta">media([7, 8, 9]) deveria dar 8.</p></div>
      </div>
      <div>
        <div className="regs"><div><span>nota</span><b>{nota}</b></div><div><span>soma</span><b>{soma}</b></div><div><span>valor devolvido</span><b>{volta}</b></div></div>
        <div className="mt-3.5">{palpite < 0 ? <p className="lead">Acompanhe as variáveis. Quando achar o defeito, clique na linha.</p> : certo ? <Nota titulo="Você achou o defeito"><p>São três notas, mas a conta divide por 2. O certo é dividir pela quantidade de notas: 24 / 3 = 8.</p></Nota> : <Nota titulo={`Linha ${palpite + 1}: não é ela`}><p>{DICAS[palpite]}</p></Nota>}</div>
      </div>
    </div>
  );
}
