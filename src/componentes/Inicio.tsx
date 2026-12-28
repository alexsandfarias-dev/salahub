import { so } from "../dados/so";
import { ehAula } from "../tipos";

export const Inicio = () => (
  <>
    <div className="hero"><div className="w">
      <div><h1>Aulas para acompanhar, testar e rever</h1><p>Conteúdo em etapas, com simulações e atividades direto na tela.</p><a className="bt" href="#so-1">Começar a Aula 1</a></div>
      <div className="pilha arte" aria-hidden="true">
        <div className="cam c0"><b>Usuário</b></div><div className="cam c1"><b>Aplicativos</b></div><div className="cam c2"><b>Sistema operacional</b></div><div className="cam c4"><b>Hardware</b></div><i className="bola" />
      </div>
    </div></div>
    <div className="w disc-l"><h2>Disciplinas</h2>
      <a className="dc" href="#so"><div><strong>{so.nome}</strong><span>{so.semestre}, {so.dia}, {so.aulas.filter(ehAula).length} aulas de conteúdo</span></div><em>Ver cronograma</em></a>
    </div>
  </>
);
