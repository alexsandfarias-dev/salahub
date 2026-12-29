// Aula 1 de Sistemas Operacionais: OC 341.
// Base: Tanenbaum e Bos (2016), seções 1.1 e 1.2; Silberschatz, Galvin e Gagne (2015), seção 1.1.
import { AppWindow, Bike, Clapperboard, Clock3, Cpu, Factory, GraduationCap, HardDrive, History, Layers, MemoryStick, Scale, Smartphone, Stethoscope, TrafficCone, User } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { Botoes, Explorar, Lista, Nota, Questoes, type Questao } from "../componentes/pecas";
import { emPartes, Equipes, Roteiro, SalaDeAula, Sorteio, type Caso } from "../componentes/atividades";
import { Cartoes, Elenco, MapaMental, Personagem, Quadrinhos, ResumoNarrado, type Cena } from "../componentes/recursos";
import { DividirCpu } from "../simuladores/DividirCpu";
import { Semaforo } from "../simuladores/Semaforo";
import { ViagemDoPedido } from "../simuladores/ViagemDoPedido";

const GERENCIAS = ["Processador", "Memória", "Dispositivos", "Arquivos", "Proteção"];
const ASSOCIE: Questao[] = [
  { p: "Você ouve música enquanto edita um texto.", r: 0, c: "Isso mesmo: o SO reparte a CPU entre os dois programas." },
  { p: "Um aplicativo com erro tenta usar a área de memória de outro.", r: 1, c: "Isso mesmo: cada programa tem sua área isolada." },
  { p: "Você conecta um pendrive e ele já funciona.", r: 2, c: "Isso mesmo: o SO usa o driver e oferece uma interface comum." },
  { p: "Você salva o trabalho na pasta Documentos.", r: 3, c: "Isso mesmo: arquivos e pastas são criados pelo SO." },
  { p: "Só você consegue apagar os seus arquivos.", r: 4, c: "Isso mesmo: o SO controla usuários e permissões." },
];
const QUIZ: Questao[] = [
  { p: "Quais são os dois objetivos básicos de um sistema operacional?", o: ["Abstração e gerência de recursos", "Navegação e edição de textos", "Refrigeração e energia"], r: 0, c: "Correto: ele simplifica o uso do hardware e reparte os recursos." },
  { p: "O que faz o SO visto como “máquina estendida”?", o: ["Aumenta a memória física", "Esconde o hardware atrás de operações simples", "Liga vários computadores"], r: 1, c: "Correto: o programador usa arquivos, não setores do disco." },
  { p: "Em qual geração a multiprogramação se popularizou?", o: ["1ª, com as válvulas", "2ª, com os transistores", "3ª, com os circuitos integrados"], r: 2, c: "Correto: foi na 3ª geração, com o OS/360." },
  { p: "Qual sistema de 1969 influenciou Linux, macOS e Android?", o: ["MS-DOS", "UNIX", "CP/M"], r: 1, c: "Correto: o UNIX nasceu nos Bell Labs." },
];
const CAMADAS = [
  ["c0", "Usuário", "Pessoas, e também outros sistemas, que querem realizar uma tarefa: escrever um texto, ver um vídeo, pagar uma conta.", "Hoje: você."],
  ["c1", "Aplicativos", "Programas que resolvem a necessidade do usuário, como editor, navegador e jogos. Eles pedem serviços ao SO, em vez de mexer direto no hardware.", "Hoje: WhatsApp, Word, navegador."],
  ["c2", "Sistema operacional", "Camada de software que torna o computador utilizável. Vai dos drivers, no baixo nível, até a interface gráfica.", "Hoje: Windows, Linux, macOS, Android, iOS."],
  ["c4", "Hardware", "A parte física: processador, memória, discos e dispositivos de entrada e saída.", "Hoje: CPU, RAM, SSD, tela, câmera."],
];
const DIA = [
  ["Reparte a CPU entre as tarefas.", "ouve música enquanto navega."],
  ["Dá uma área isolada a cada programa e pode usar o disco para ampliar a memória.", "vê um aplicativo travar e os outros seguirem."],
  ["Usa drivers e oferece uma interface comum para aparelhos diferentes.", "conecta um pendrive e ele já funciona."],
  ["Cria e organiza arquivos e diretórios.", "separa seus documentos em pastas."],
  ["Controla usuários, senhas e permissões.", "faz login e só acessa o que é seu."],
];
const HISTORIA: { anos: string; nome: string; so: string; fatos: string[]; fim: string }[] = [
  { anos: "1945 a 1955", nome: "Válvulas", so: "Sem sistema operacional", fatos: ["Máquinas enormes, com milhares de válvulas.", "Programação em linguagem de máquina ou ligando fios em painéis.", "Cada programador reservava a máquina e a operava sozinho."], fim: "Problema da época: a máquina parava a cada troca de tarefa." },
  { anos: "1955 a 1965", nome: "Transistores", so: "Sistemas em lote: FMS e IBSYS", fatos: ["Os trabalhos chegavam em cartões perfurados.", "Um computador barato gravava os cartões em fita; o caro só processava.", "As tarefas eram agrupadas em lotes."], fim: "O que resolveu: menos tempo perdido entre uma tarefa e outra." },
  { anos: "1965 a 1980", nome: "Circuitos integrados", so: "OS/360, MULTICS e UNIX", fatos: ["Multiprogramação: vários programas na memória ao mesmo tempo.", "Tempo compartilhado: vários usuários na mesma máquina.", "Em 1969 nasce o UNIX, nos Bell Labs."], fim: "O que resolveu: a CPU deixou de ficar parada durante a E/S." },
  { anos: "1980 até hoje", nome: "Computador pessoal", so: "MS-DOS, Mac OS, Windows e Linux", fatos: ["MS-DOS (1981): linha de comando.", "Mac OS (1984) e Windows (1985): interface gráfica.", "Linux (1991): código aberto feito em rede."], fim: "O que resolveu: o computador chegou às casas e ficou mais fácil de usar." },
  { anos: "1990 até hoje", nome: "Dispositivos móveis", so: "Symbian, iOS e Android", fatos: ["Anos 1990: o Nokia N9000 une telefone e agenda digital.", "2007: chega o iPhone; o Android vem em seguida.", "O SO passa a cuidar também de bateria, sensores e conexão."], fim: "O que resolveu: o computador cabe no bolso e está sempre conectado." },
];
const SETE = ["Validar os parâmetros do pedido", "Checar se o disco está pronto", "Ligar o motor do disco", "Posicionar a cabeça de leitura", "Ler o diretório e achar o arquivo", "Ir até o bloco inicial", "Copiar o bloco para a memória"];

function AbrirArquivo() {
  const [m, setM] = useState(0);
  return (
    <>
      <Botoes rotulo="Comparar" opcoes={["Sem sistema operacional", "Com sistema operacional"]} valor={m} aoMudar={setM} />
      <div aria-live="polite">
        {m ? (
          <><pre className="cod">open("notas.txt")</pre><p className="lead">O SO executa os sete passos por você. O mesmo comando vale para pendrive, SSD ou disco na rede.</p>
            <Lista className="metas" itens={[<><b>Mais simples</b> usar arquivos, não registradores.</>, <><b>Independente</b> o aplicativo não depende do modelo do disco.</>, <><b>Uniforme</b> aparelhos diferentes, a mesma forma de uso.</>]} /></>
        ) : (
          <><p className="lead">O próprio programa teria de cuidar de tudo:</p><ol className="passos">{SETE.map((p, i) => <li key={p} style={{ "--i": i } as CSSProperties}>{p}</li>)}</ol></>
        )}
      </div>
    </>
  );
}

const CENAS: Cena[] = [
  { titulo: "No meio do caminho", figura: Elenco(<AppWindow />, <Layers />, <Cpu />), fala: "O sistema operacional é a camada de software entre os aplicativos e o hardware. Sem ele, cada programa teria de lidar sozinho com cada aparelho." },
  { titulo: "Esconder o que é complicado", figura: Elenco(<HardDrive />, <AppWindow />), fala: "A primeira função é a abstração. O sistema oferece ideias simples, como o arquivo, no lugar dos detalhes do disco." },
  { titulo: "Repartir o que é disputado", figura: Elenco(<Clock3 />, <Cpu />, <MemoryStick />), fala: "A segunda função é gerenciar recursos. A CPU é dividida no tempo: os programas se revezam. A memória é dividida no espaço: cada um recebe uma parte." },
  { titulo: "O que fazer e como fazer", figura: Elenco(<Scale />, <Clock3 />), fala: "A política decide o que fazer. O mecanismo é o meio de fazer. Separar os dois permite mudar a regra sem refazer o sistema." },
  { titulo: "Setenta anos em uma cena", figura: Elenco(<Factory />, <History />, <Smartphone />), fala: "Cada geração resolveu um problema da anterior. As máquinas saíram de salas inteiras e chegaram ao bolso, e os sistemas mudaram com elas." },
];


const CLIENTES: Caso[] = [
  { icone: Stethoscope, titulo: "Recepção de um posto de saúde", texto: "São três computadores antigos, com pouca memória. A equipe usa um sistema de agendamento pelo navegador e imprime fichas.", pontos: ["Não há verba para trocar as máquinas.", "Quem usa tem pouca experiência com computador.", "Os dados dos pacientes precisam de proteção."] },
  { icone: Bike, titulo: "Entregadores de um restaurante", texto: "Cada entregador recebe os pedidos em um aplicativo, segue o mapa e confirma a entrega com uma foto.", pontos: ["A bateria precisa durar o turno inteiro.", "O uso é na rua, com uma mão só.", "Dependem de GPS, câmera e internet móvel."] },
  { icone: GraduationCap, titulo: "Matrícula on-line da faculdade", texto: "No primeiro dia, centenas de alunos acessam ao mesmo tempo. O sistema fica em um computador que ninguém usa diretamente.", pontos: ["Não pode parar durante a matrícula.", "Muitos acessos no mesmo minuto.", "A manutenção é feita a distância."] },
  { icone: TrafficCone, titulo: "Semáforos de um cruzamento", texto: "Um equipamento pequeno troca as luzes no tempo certo e detecta quando um pedestre aperta o botão.", pontos: ["O tempo de resposta não pode falhar.", "Não há tela, teclado nem usuário.", "Funciona sozinho por anos."] },
  { icone: Clapperboard, titulo: "Estúdio de edição de vídeo", texto: "Duas pessoas editam vídeos longos, com programas pesados, dois monitores e arquivos enormes.", pontos: ["Os programas de edição precisam existir para o sistema.", "A placa de vídeo é muito exigida.", "Perder um arquivo custa dias de trabalho."] },
];
const PERGUNTAS = [
  "O que existe entre os aplicativos e o hardware?",
  "Dê um exemplo de abstração que você usou hoje.",
  "Qual é a diferença entre dividir um recurso no tempo e no espaço?",
  "O que aconteceria se dois programas usassem a impressora ao mesmo tempo, sem um sistema operacional?",
  "Por que o sistema de um celular se preocupa tanto com a bateria?",
  "Como se usava um computador antes de existir sistema operacional?",
  "Que problema os sistemas em lote resolveram?",
  "O que é o kernel?",
  "Qual gerência decide quem pode abrir um arquivo?",
  "Dê um exemplo de política e um de mecanismo.",
];

export const so01 = emPartes(
  [
    { t: "Para começar", corpo: <><h2>Você clica em “Salvar”. O que acontece até o arquivo chegar ao disco?</h2><p className="lead">Pense na sua resposta e depois clique no botão para acompanhar o pedido.</p><ViagemDoPedido /></> },
    { t: "O que você vai aprender", corpo: <><h2>Ao final desta aula, você será capaz de</h2><Lista className="metas" itens={[<><b>Definir</b> o que é um sistema operacional e onde ele atua.</>, <><b>Explicar</b> as funções de abstração e de gerência de recursos.</>, <><b>Identificar</b> as principais funcionalidades de um SO.</>, <><b>Descrever</b> a evolução dos SOs em cinco gerações.</>, <><b>Relacionar</b> marcos históricos aos sistemas que usamos hoje.</>]} /></> },
    { t: "As camadas do computador", corpo: <><h2>O SO fica entre os aplicativos e o hardware</h2><p className="lead">Clique em cada camada para saber o que ela faz.</p><Explorar duo="duo" className="pilha clic" rotulo="Camadas" inicial={2} itens={CAMADAS.map(([c, nome, texto, ex]) => ({ botao: { rotulo: <b>{nome}</b>, className: `cam ${c}` }, nota: <Nota titulo={nome} ex={ex}><p>{texto}</p></Nota> }))} /></> },
    { t: "O que é um SO", corpo: <><h2>O que é um sistema operacional?</h2><p className="def">É a camada de software que opera entre o hardware e os aplicativos e oferece um ambiente simples, seguro e eficiente para executar programas.</p><div className="dois"><div><h3>Abstração</h3><p>Esconde a complexidade do hardware. Você salva um “arquivo”, sem pensar em setores do disco.</p><p className="ex">Visão de cima para baixo: máquina estendida.</p></div><div><h3>Gerência</h3><p>Reparte os recursos entre os programas: a CPU no tempo, a memória e o disco no espaço.</p><p className="ex">Visão de baixo para cima: gerenciador de recursos.</p></div></div><p className="lead">O núcleo do SO, chamado <b>kernel</b>, fica em execução o tempo todo.</p></> },
    { t: "Abstração na prática", corpo: <><h2>Abrir um arquivo: 7 passos ou 1 comando?</h2><AbrirArquivo /></> },
    { t: "Simulador: dividir a CPU", corpo: <><h2>Três programas, uma CPU: quem usa agora?</h2><p className="lead">Escolha uma forma de dividir o processador e compare quando cada programa começa a responder.</p><DividirCpu /></> },
    { t: "As cinco gerências", corpo: <><h2>As cinco gerências no seu dia a dia</h2><p className="lead">Clique em uma gerência para ver o que ela faz.</p><Explorar duo="duo inv" className="pilha clic lista" rotulo="Gerências" itens={GERENCIAS.map((g, i) => ({ botao: { rotulo: <b>{g}</b>, className: "cam c1" }, nota: <Nota titulo={g} ex={`Você percebe quando ${DIA[i][1]}`}><p>{DIA[i][0]}</p></Nota> }))} /></> },
    { t: "O que cada SO prioriza", corpo: <><h2>Facilidade para a pessoa ou aproveitamento da máquina?</h2><p className="lead">A mesma camada de software faz escolhas diferentes conforme o aparelho. Antes de ler, tente completar a tabela com sua equipe.</p><table className="tab"><thead><tr><th scope="col">Onde está</th><th scope="col">Quem usa</th><th scope="col">Prioridade</th></tr></thead><tbody><tr><th scope="row">Computador pessoal</th><td>Uma pessoa por vez</td><td>Ser fácil de usar e responder bem</td></tr><tr><th scope="row">Máquina de grande porte</th><td>Muitas pessoas, por terminais</td><td>Aproveitar cada recurso e dividir com justiça</td></tr><tr><th scope="row">Celular</th><td>Uma pessoa, com toque e rede sem fio</td><td>Interação simples e economia de bateria</td></tr><tr><th scope="row">Equipamentos, como o carro</th><td>Quase ninguém percebe</td><td>Funcionar sozinho, sem intervenção</td></tr></tbody></table><Nota titulo="Dois pontos de vista"><p>Para quem usa, o SO é o que deixa o computador prático. Para a máquina, é quem reparte os recursos e controla os programas.</p></Nota></> },
    { t: "Política e mecanismo", corpo: <><h2>Política é o que fazer. Mecanismo é como fazer.</h2><p className="lead">O semáforo é o mecanismo. O tempo de verde é a política. Mude a política e veja que o semáforo continua o mesmo.</p><Semaforo /></> },
    { t: "Quadrinhos: programar em 1962", corpo: <><h2>Uma vírgula, meio dia perdido</h2><Quadrinhos quadros={[
      { figura: <Personagem icone={User} cor={1} boca="fala" />, fala: "Terminei! São 200 cartões perfurados.", legenda: "O programador entrega o maço no balcão e vai tomar café." },
      { figura: <Personagem icone={Factory} cor={2} boca="fala" />, fala: "Entre na fila. Vai junto com o lote das 10 h.", legenda: "O operador reúne várias tarefas em uma fita para a máquina não parar." },
      { figura: <Personagem icone={Cpu} cor={4} boca="fala" />, fala: "Erro na linha 37. Próximo!", legenda: "A máquina não espera. Passa direto à tarefa seguinte do lote." },
      { figura: <Personagem icone={User} cor={1} boca="fala" />, fala: "Era só uma vírgula... Volto à tarde.", legenda: "Foi essa espera que levou ao tempo compartilhado, com um terminal para cada pessoa." },
    ]} /><p className="fr">Compare com o seu dia: quanto tempo você leva para descobrir um erro no seu código?</p></> },
    { t: "História em cinco gerações", corpo: <><h2>De salas cheias de válvulas ao computador no bolso</h2><p className="lead">Clique em uma geração. Repare qual problema cada uma resolveu.</p><Explorar className="ger" rotulo="Gerações" itens={HISTORIA.map((h, i) => ({ botao: { rotulo: <><span>{i + 1}ª</span><b>{h.nome}</b><small>{h.anos}</small></> }, nota: <Nota titulo={h.so} ex={h.fim}><Lista itens={h.fatos} /></Nota> }))} /></> },
    { t: "Mapa mental", corpo: <><h2>Monte o mapa de memória</h2><p className="lead">Antes de abrir cada ramo, diga em voz alta o que você lembra dele.</p><MapaMental centro="Sistema operacional" ramos={[
      { nome: "O que é", folhas: ["Camada entre aplicativos e hardware", "Kernel: sempre em execução", "Facilita e controla"] },
      { nome: "Abstração", folhas: ["Máquina estendida", "Arquivo no lugar de setores", "Visão de cima para baixo"] },
      { nome: "Gerência", folhas: ["No tempo: CPU", "No espaço: memória e disco", "Política e mecanismo"] },
      { nome: "História", folhas: ["Válvulas: sem SO", "Lotes e fitas", "Multiprogramação", "PC e celular"] },
    ]} /></> },
  ],
  [
    { t: "Atividades de hoje", corpo: <Roteiro tarefas={[{ nome: "Questionário diagnóstico", modo: "Individual", min: 10, texto: "No portal Digital Fametro. Serve para o professor conhecer a turma. Responda sem consultar." }, { nome: "Qual gerência?", modo: "Em dupla", min: 10, texto: "Responda sozinho, compare com o colega e só então clique." }, { nome: "Qual sistema para cada cliente?", modo: "Em equipe", min: 30, texto: "20 minutos para decidir e 2 minutos por equipe para apresentar." }, { nome: "Perguntas e respostas", modo: "Turma toda", min: 10, texto: "Uma pergunta sorteada por vez." }, { nome: "Questões para entregar", modo: "Individual", min: 25, texto: "No Google Sala de Aula. Comece agora e tire as dúvidas com o professor." }, { nome: "Fechamento", modo: "Turma toda", min: 5, texto: "Diga em uma frase o que você levou desta aula." }]} /> },
    { t: "Atividade: qual gerência?", corpo: <><h2>Qual gerência entra em ação?</h2><Questoes itens={ASSOCIE} opcoes={GERENCIAS} convite="Discuta com um colega antes de clicar." /></> },
    { t: "Atividade em equipe: um sistema para cada cliente", corpo: <><h2>Que sistema operacional você indicaria?</h2><p className="lead">Cada equipe atende um cliente. Se houver mais equipes, duas pegam o mesmo caso e comparam as escolhas.</p><Equipes casos={CLIENTES} pontos="O que pesa na escolha" entrega={["O tipo de sistema escolhido e um exemplo real.", "As duas gerências mais exigidas neste caso e o motivo.", "O que daria errado com uma escolha ruim."]} /></> },
    { t: "Perguntas e respostas", corpo: <><h2>Sua vez de explicar</h2><Sorteio perguntas={PERGUNTAS} /></> },
    { t: "Questões para entregar", corpo: <SalaDeAula aula="Aula 1: OC 341" dica="Responda com suas palavras. O que não terminar em sala, conclua até a data marcada na tarefa." questoes={["Quais são os dois objetivos principais de um SO? Explique cada um com um exemplo.", "Por que a abstração de recursos é importante para quem desenvolve aplicativos?", "Compare as visões de máquina estendida e de gerenciador de recursos.", "Escolha uma geração e explique como o hardware da época mudou o SO."]} /> },
  ],
  [
    { t: "Verifique o que aprendeu", corpo: <><h2>Verifique o que aprendeu</h2><Questoes itens={QUIZ} convite="Quatro perguntas rápidas." /></> },
    { t: "Cartões de estudo", corpo: <><h2>Você consegue explicar?</h2><Cartoes cartoes={[
      ["Sistema operacional", "Camada de software entre o hardware e os aplicativos."],
      ["Kernel", "O núcleo do SO, que fica em execução o tempo todo."],
      ["Abstração", "Oferecer uma ideia simples, como o arquivo, no lugar dos detalhes do hardware."],
      ["Dividir no tempo", "Os programas se revezam no uso de um recurso, como a CPU."],
      ["Dividir no espaço", "Cada programa recebe uma parte do recurso, como a memória."],
      ["Sistema em lote", "Tarefas reunidas e executadas em sequência, sem conversar com o usuário."],
      ["Multiprogramação", "Vários programas na memória: enquanto um espera, outro usa a CPU."],
      ["Tempo compartilhado", "Cada usuário recebe fatias curtas de CPU e tem a sensação de usar a máquina sozinho."],
    ]} /></> },
    { t: "Resumo narrado", corpo: <><h2>A aula em cinco cenas</h2><ResumoNarrado cenas={CENAS} /></> },
    { t: "Resumo", corpo: <><h2>O que levar desta aula</h2><Lista className="metas" itens={[<>O SO é a camada <b>entre o hardware e os aplicativos</b>.</>, <>Seus dois objetivos são <b>abstrair</b> o hardware e <b>gerenciar</b> os recursos.</>, "São cinco gerências: processador, memória, dispositivos, arquivos e proteção.", "A história acompanha o hardware: válvulas, transistores, circuitos integrados, PCs e celulares."]} /><p className="lead"><b>Próxima aula:</b></p><Lista itens={["OC 342: Tipos de Sistemas Operacionais Monoprogramáveis, Multiprogramáveis e com Múltiplos Processadores.", "OC 343: Conceitos de Hardware e Software, Memória Principal, Secundária e Cache."]} /><h3>Para ler mais</h3><Lista className="refs" itens={["TANENBAUM, A. S.; BOS, H. Sistemas operacionais modernos. 4. ed. São Paulo: Pearson, 2016. Seções 1.1 e 1.2.", "SILBERSCHATZ, A.; GALVIN, P. B.; GAGNE, G. Fundamentos de sistemas operacionais. 9. ed. Rio de Janeiro: LTC, 2015. Seção 1.1."]} /></> },
  ],
);
