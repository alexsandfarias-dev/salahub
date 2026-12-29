// Plano de ensino e cronograma. Fonte: plano de aprendizagem (PPC 2026) e Calendário Acadêmico 2027/1.
import { Menu } from "lucide-react";
import { Fragment, useEffect, useState, type ReactNode } from "react";
import { Botoes, Lista } from "../componentes/pecas";
import { so } from "../dados/so";
import { porUnidade, unidadeDo } from "../dados/unidades";
import { ehAula } from "../tipos";

const Cronograma = () => (
  <>
    <p>São 18 segundas-feiras de 3 horas, com 16 aulas e duas provas, e mais 4 aulas on-line aos sábados. Total: 66 horas.</p>
    <table className="tab crono"><thead><tr><th scope="col">Data</th><th scope="col">Aula</th><th scope="col">Objetos de conhecimento</th></tr></thead><tbody>
      {so.aulas.map((x, i) => {
        const nova = ehAula(x) && x.bloco !== so.aulas.slice(0, i).filter(ehAula).at(-1)?.bloco;
        return (
          <Fragment key={x.data}>
            {nova && <tr className="unidade"><th colSpan={3} scope="rowgroup">{x.bloco}</th></tr>}
            {ehAula(x)
              ? <tr><td>{x.data}</td><td><a href={`#so-${x.n}`}>Aula {x.n}</a></td><td>{x.oc.map((o) => <small key={o.num}><b>OC {o.num}:</b> {o.titulo}{unidadeDo(o.num) !== x.bloco && ` (${unidadeDo(o.num).split(":")[0]})`}</small>)}</td></tr>
              : <tr className="aval"><td>{x.data}</td><th scope="row">{x.titulo}</th><td><small>{x.titulo.endsWith("N1") ? "Unidades I e II" : "Unidades V e VI"}</small></td></tr>}
          </Fragment>
        );
      })}
      <tr className="unidade"><th colSpan={3} scope="rowgroup">Aulas on-line, aos sábados</th></tr>
      <tr><td>A confirmar</td><td>Quatro aulas de 3 horas</td><td><small>O professor avisa as datas e o endereço da sala.</small></td></tr>
    </tbody></table>
    <h3>Outras datas do calendário</h3>
    <Lista itens={["Semana da N1: 1 a 7 de abril. Segunda chamada: 13 a 16 de abril.", "Avaliações parciais da N2: 12 de abril a 22 de maio.", "Semana da N2: 9 a 16 de junho. Segunda chamada: até 21 de junho.", "Exame final: 25 a 28 de junho."]} />
    <p className="refs">Fonte: Calendário Acadêmico Fametro 2027/1. A instituição pode alterar as datas durante o semestre.</p>
  </>
);

const Ementa = () => (
  <>
    <h2>Ementa</h2>
    <p>História e funções dos sistemas operacionais. Estrutura dos sistemas operacionais. Conceito e estados de um processo. Concorrência. Métodos para comunicação e sincronização. Escalonamento. Gerência de memória: paginação, segmentação e memória virtual. Monoprocessamento e multiprocessamento. Alocação de recursos e deadlocks. Gerenciamento de arquivos. Gerenciamento de entrada/saída. Métodos de acesso. Fundamentos de thread e multithread.</p>
    <h2>Objetivo geral</h2>
    <p>Compreender, analisar e aplicar conceitos fundamentais e avançados de sistemas operacionais, seus componentes e sua integração com o hardware, para selecionar soluções adequadas a diferentes aplicações.</p>
    <h2>Objetivos específicos</h2>
    <Lista itens={["Identificar os conceitos de sistemas operacionais, seus componentes e a interação com o hardware.", "Analisar se um sistema operacional é adequado a cada cenário, avaliando características, estrutura de arquivos e técnicas de desenvolvimento.", "Avaliar criticamente a escolha de sistemas e soluções, com atenção à ética, à técnica e à eficiência."]} />
    <h2>Habilidades e competências</h2>
    <Lista itens={["Analisar, projetar, desenvolver, testar, implantar e manter sistemas de informação.", "Avaliar, selecionar e usar metodologias, tecnologias e ferramentas da Engenharia de Software, linguagens de programação e bancos de dados.", "Coordenar equipes de produção de software.", "Vistoriar, periciar, avaliar e emitir laudo e parecer técnico na área de formação."]} />
    <h2>Unidades</h2>
    {porUnidade(so.aulas.filter(ehAula)).map((u) => <Fragment key={u.nome}><h3>{u.nome}</h3><Lista itens={u.itens.map((o) => <><b>Objeto de Conhecimento {o.num}:</b> {o.titulo}</>)} /></Fragment>)}
    <h2>Dados da disciplina</h2>
    <p>Análise e Desenvolvimento de Sistemas, 2º período, 66 horas, semestre {so.semestre}. Prof. Alexsander Farias.</p>
  </>
);

const Metodologia = () => (
  <>
    <h2>Aula presencial</h2>
    <p>São 3 horas seguidas, uma vez por semana, em duas partes. Horário: a confirmar.</p>
    <table className="tab"><thead><tr><th scope="col">Parte</th><th scope="col">Tempo</th><th scope="col">O que acontece</th></tr></thead><tbody>
      <tr><th scope="row">Aula expositiva</th><td>cerca de 1h30</td><td>Explicação com conversa, demonstrações e simuladores.</td></tr>
      <tr><th scope="row">Atividades em sala</th><td>cerca de 1h30</td><td>Trabalho individual, em dupla e em equipe, com o professor por perto.</td></tr>
    </tbody></table>
    <h2>Metodologia de ensino</h2>
    <p>O plano da disciplina prevê aulas expositivas dialogadas e aprendizagem baseada em times (TBL). Também podem ser usados estudo de caso, problemas e estudo antes da aula.</p>
    <h2>Atividades que você vai encontrar</h2>
    <Lista itens={[<><b>Em equipe:</b> estudos de caso, seminários e debates.</>, <><b>Turma toda:</b> perguntas e respostas.</>, <><b>Individuais:</b> questionários e exercícios.</>, <><b>Google Sala de Aula:</b> entrega das questões de cada aula.</>]} />
    <h2>Atividade on-line obrigatória</h2>
    <p>Cada aula termina com 10 perguntas, que você responde aqui no SalaHub. Com nota 6,0 ou mais, a aula seguinte abre. Abaixo disso, reveja o conteúdo e tente de novo depois de 5 minutos. Essa nota não conta para a N1 nem para a N2. As aulas abrem na ordem, e uma unidade só começa quando a anterior termina.</p>
    <h2>Antes e depois da aula</h2>
    <p>No fim de cada aula há leituras indicadas, para você se aprofundar. As aulas com simuladores trazem também cartões de estudo e um resumo narrado.</p>
  </>
);

const Avaliacao = () => (
  <>
    <h2>N1: prova institucional</h2>
    <p>Dia 5 de abril, sobre as Unidades I e II. Vale 10 pontos: 8 questões objetivas (4,0), 1 discursiva (4,0) e 2 questões da atividade transversal (2,0).</p>
    <h2>N2: parciais e prova institucional</h2>
    <p><b>Avaliações parciais, 10 pontos.</b> São três atividades (4,0, 3,0 e 3,0) sobre as Unidades III e IV. Quando há Inovatech, ele vale 6,0 e as demais atividades somam 4,0.</p>
    <p><b>Prova institucional, 10 pontos.</b> Dia 14 de junho, sobre as Unidades V e VI: 8 questões objetivas (6,0) e 1 discursiva (4,0).</p>
    <p>A nota N2 é a média entre as parciais e a prova.</p>
    <h2>Média do semestre</h2>
    <p>É a média entre a N1 e a N2.</p>
    <div className="media"><div><b>6,0 ou mais</b>Aprovado</div><div><b>De 4,0 a 5,9</b>Exame final</div><div><b>Menos de 4,0</b>Reprovado</div></div>
    <p>No exame final, a média do semestre soma com a nota do exame e divide por 2. Com 5,0 ou mais, você é aprovado. O exame cobre todas as unidades e não tem segunda chamada.</p>
    <p>As atividades feitas em sala nas demais aulas não valem nota, a menos que o professor avise antes. Elas mostram a você e ao professor o que ainda precisa de revisão.</p>
    <p className="refs">Fonte: plano de ensino da disciplina e Calendário Acadêmico Fametro 2027/1.</p>
  </>
);

const Bibliografia = () => (
  <>
    <h2>Livros que guiam as aulas</h2>
    <Lista itens={["SILBERSCHATZ, A.; GALVIN, P. B.; GAGNE, G. Fundamentos de sistemas operacionais. 9. ed. Rio de Janeiro: LTC, 2015.", "TANENBAUM, A. S.; BOS, H. Sistemas operacionais modernos. 4. ed. São Paulo: Pearson, 2016."]} />
    <h2>Bibliografia básica do plano</h2>
    <Lista itens={["SILBERSCHATZ, A.; GALVIN, P. B.; GAGNE, G. Fundamentos de sistemas operacionais. 9. ed. Rio de Janeiro: LTC, 2015.", "OLIVEIRA, R. S. de. Sistemas operacionais. 4. ed. Porto Alegre: Bookman, 2010.", "MACHADO, F. B. Arquitetura de sistemas operacionais. 4. ed. Rio de Janeiro: LTC. Minha Biblioteca."]} />
    <h2>Bibliografia complementar</h2>
    <Lista itens={["CÓRDOVA JR., R. S.; LEDUR, C. L.; MORAIS, I. S. de. Sistemas operacionais. Porto Alegre: SAGAH, 2018.", "FARIA, H. M. de. Bacula: community e enterprise. 4. ed. Rio de Janeiro: Brasport, 2020.", "STALLINGS, W. Arquitetura e organização de computadores. 10. ed. São Paulo: Pearson, 2017.", "TANENBAUM, A. S. Sistemas operacionais: projeto e implementação. 3. ed. Porto Alegre: Bookman, 2008.", "TANENBAUM, A. S.; AUSTIN, T. Organização estruturada de computadores. São Paulo: Pearson Prentice Hall, 2013."]} />
  </>
);

const ABAS: [string, () => ReactNode][] = [["Cronograma", Cronograma], ["Ementa e objetivos", Ementa], ["Metodologia", Metodologia], ["Avaliação", Avaliacao], ["Bibliografia", Bibliografia]];
export function Plano({ menu }: { menu: () => void }) {
  const [i, setI] = useState(0), Aba = ABAS[i][1];
  useEffect(() => { document.title = "Plano e cronograma | SalaHub"; }, []);
  return (
    <main className="pag plano">
      <div className="pag-topo"><button className="ic" aria-label="Menu" onClick={menu}><Menu size={21} /></button></div>
      <h1>Plano e cronograma</h1>
      <p className="sub">{so.nome}, semestre {so.semestre}, {so.dia}</p>
      <Botoes rotulo="Partes do plano" className="filtros" opcoes={ABAS.map((a) => a[0])} valor={i} aoMudar={setI} />
      <Aba />
    </main>
  );
}
