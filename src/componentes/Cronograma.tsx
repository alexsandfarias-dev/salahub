import { etapasDa, temSimulacoes } from "../aulas";
import { so } from "../dados/so";
import { ehAula } from "../tipos";

export const Cronograma = () => (
  <>
    <div className="topo"><div className="w"><h1>{so.nome}</h1><p>Cronograma de {so.semestre}, {so.dia}</p></div></div>
    <div className="w"><ul className="cr">
      {so.aulas.map((a, i) => (
        <li key={a.data}>
          {ehAula(a) && a.bloco !== so.aulas[i - 1]?.bloco && <h2>{a.bloco}</h2>}
          {ehAula(a)
            ? <a href={`#so-${a.n}`}><b>{a.data}</b><span>{a.titulo}</span><small className={temSimulacoes(a) ? "ok" : ""}>{temSimulacoes(a) ? "Com simulações" : `${etapasDa(a).length} etapas`}</small></a>
            : <div className="pv"><b>{a.data}</b><span>{a.titulo}</span><small>{a.prova.replace("Conforme o plano de ensino: ", "")}</small></div>}
        </li>
      ))}
    </ul></div>
  </>
);
