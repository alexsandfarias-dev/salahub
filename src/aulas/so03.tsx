// Aula 3 de Sistemas Operacionais: OCs 344 e 345.
// Base: Tanenbaum e Bos (2016), seções 1.3.1, 1.3.4, 1.3.5, 1.8.3 e 5.1; Silberschatz, Galvin e Gagne (2015), seções 1.2.3, 2.5, 2.8.1, 8.1 e 13.2.
import { AppWindow, Bug, Cable, Cog, Cpu, DoorOpen, FileCode, HardDrive, Keyboard, Link, MemoryStick, Move, Puzzle, Search, ScrollText } from "lucide-react";
import { useState } from "react";
import { Botoes, Explorar, Lista, Nota, Questoes, type Questao } from "../componentes/pecas";
import { Debate, emPartes, Roteiro, SalaDeAula, Sorteio } from "../componentes/atividades";
import { Carrossel, Cartoes, Elenco, MapaMental, Personagem, Quadrinhos, ResumoNarrado, type Cena } from "../componentes/recursos";
import { CorridaDosBarramentos } from "../simuladores/Barramentos";
import { CaminhoDoCodigo, CompiladoOuInterpretado } from "../simuladores/CaminhoDoCodigo";
import { Depurador } from "../simuladores/Depurador";
import { FormasDeES } from "../simuladores/FormasDeES";
import { GanhoDoPipeline, Pipeline } from "../simuladores/Pipeline";

const PALPITES = ["Pode ser. O programa pode depender de uma biblioteca que só existe no seu computador.", "Pode ser. Um executável feito para um tipo de processador não roda em outro.", "Também pode ser. Se o programa usa um aparelho, o sistema precisa do driver dele."];
function Caso() {
  const [i, setI] = useState(-1);
  return (
    <>
      <Botoes rotulo="Palpites" opcoes={["Falta alguma biblioteca", "O processador é de outro tipo", "Falta um driver"]} valor={i} aoMudar={setI} />
      {i >= 0 && <Nota titulo={PALPITES[i]} ex="Ao final da aula, você vai saber qual pergunta fazer ao cliente para descobrir."><p>As três causas são reais e quebram o programa em momentos diferentes.</p></Nota>}
    </>
  );
}

const PAPEIS = [
  ["c0", "Dispositivo", "O aparelho em si: tela, teclado, disco. Faz o trabalho físico.", "Exemplo: o disco que gira ou a tecla que afunda."],
  ["c1", "Controlador", "Um chip que comanda o aparelho. Tem registradores, onde recebe ordens e informa a situação, e costuma ter um buffer para guardar os dados que chegam.", "Exemplo: a plaquinha presa ao disco."],
  ["c2", "Driver", "O programa que sabe conversar com aquele controlador. Traduz o pedido do sistema para comandos do aparelho.", "Quem fabrica o controlador costuma oferecer um driver para cada sistema operacional."],
  ["c4", "Sistema operacional", "Pede sempre do mesmo jeito: “leia”, “grave”. Não precisa conhecer os detalhes de cada modelo.", "Por isso um SO aceita aparelhos criados depois dele."],
].map(([c, nome, texto, ex]) => ({ botao: { rotulo: <b>{nome}</b>, className: `cam ${c}` }, nota: <Nota titulo={nome} ex={ex}><p>{texto}</p></Nota> }));

const Placa = () => (
  <svg className="placa-mae" viewBox="0 0 900 400" role="img" aria-label="A CPU se liga à memória por um barramento rápido, à placa de vídeo por PCIe e a um chip controlador, que atende disco, USB e rede.">
    <g className="via" strokeWidth="7"><path d="M340 75H190" /><path d="M560 75H710" /><path d="M450 120V200" /><path d="M450 270V310H130V330M450 270V330M450 270V310H770V330" /></g>
    {[["M340 75H190", 0], ["M560 75H710", 0.4], ["M450 120V200", 0.8], ["M450 270V310H130V330", 1.2], ["M450 270V310H770V330", 1.7]].map(([d, t]) => <circle key={d} className="dado" r="8" style={{ offsetPath: `path("${d}")`, animationDelay: `${t}s` }} />)}
    <rect className="forte" x="340" y="30" width="220" height="90" rx="12" /><text className="claro" x="450" y="72">CPU</text><text className="claro" x="450" y="97">núcleos e cache</text>
    <rect x="20" y="35" width="170" height="80" rx="10" /><text x="105" y="81">Memória</text><rect x="710" y="35" width="170" height="80" rx="10" /><text x="795" y="81">Placa de vídeo</text>
    <rect className="meio-c" x="310" y="200" width="280" height="70" rx="12" /><text className="claro" x="450" y="241">Chip controlador da placa</text>
    <rect x="40" y="330" width="180" height="58" rx="10" /><text x="130" y="365">Disco</text><rect x="350" y="330" width="200" height="58" rx="10" /><text x="450" y="365">Teclado e mouse</text><rect x="680" y="330" width="180" height="58" rx="10" /><text x="770" y="365">Rede</text>
    <text className="rot" x="265" y="60">DDR</text><text className="rot" x="635" y="60">PCIe</text><text className="rot" x="488" y="166">DMI</text><text className="rot" x="230" y="300">SATA</text><text className="rot" x="483" y="302">USB</text><text className="rot" x="670" y="300">PCIe</text>
  </svg>
);

const p = (t: string) => <p>{t}</p>;
const QUIZ: Questao[] = [
  { p: "Quem traduz o pedido do sistema operacional para um modelo específico de impressora?", o: ["O barramento", "O driver", "O ligador"], r: 1, c: "Correto: o driver conhece os comandos daquele controlador." },
  { p: "No DMA, quando a CPU participa da transferência?", o: ["A cada palavra", "Só para dar a ordem e no aviso de término", "Nunca, nem para começar"], r: 1, c: "Correto: no meio do caminho, ela fica livre para outros programas." },
  { p: "Um pipeline de 5 estágios executa 20 instruções sem interrupções. Quantos ciclos leva?", o: ["24", "25", "100"], r: 0, c: "Correto: 5 + 20 − 1 = 24. Sem pipeline, seriam 100." },
  { p: "O programa compilou, mas apareceu “undefined reference”. O que aconteceu?", o: ["Erro de digitação que quebra a regra da linguagem", "O ligador não achou o código de uma função", "Faltou memória para rodar"], r: 1, c: "Correto: a função foi chamada, mas seu código não está em nenhum arquivo ligado." },
];
const FERRAMENTAS = ["Compilador", "Ligador", "Carregador", "Depurador", "Driver"];
const CASOS: Questao[] = [
  { p: "O sistema da loja abre no seu computador, mas no do cliente reclama de uma DLL ausente.", r: 2, c: "Isso mesmo: a biblioteca é procurada quando o programa é carregado." },
  { p: "O relatório sai sem nenhuma mensagem de erro, mas o total está errado.", r: 3, c: "Isso mesmo: é preciso acompanhar a execução e observar as variáveis." },
  { p: "A impressora nova está ligada no cabo, mas o sistema não consegue imprimir.", r: 4, c: "Isso mesmo: sem o driver, o SO não sabe conversar com aquele modelo." },
  { p: "Você esqueceu de fechar uma chave, e nenhum arquivo foi gerado.", r: 0, c: "Isso mesmo: o compilador confere as regras da linguagem." },
  { p: "Um colega apagou o arquivo que tinha a função calcularImposto. Os outros compilam, mas o executável não sai.", r: 1, c: "Isso mesmo: cada arquivo compila sozinho, mas falta uma peça na hora de juntar." },
];

const CENAS: Cena[] = [
  { titulo: "O aparelho e seu tradutor", figura: Elenco(<Personagem icone={Keyboard} cor={2} />, <Personagem icone={Cog} cor={3} />, <Personagem icone={AppWindow} cor={1} />), fala: "Cada aparelho tem um controlador, que é um chip. Quem conversa com ele é o driver. Assim, o sistema operacional faz sempre o mesmo pedido, seja qual for o modelo." },
  { titulo: "Três jeitos de esperar", figura: Elenco(<Cpu />, <HardDrive />, <MemoryStick />), fala: "Na espera ocupada, a CPU fica perguntando se acabou. Com interrupção, ela é avisada. Com DMA, ela só dá a ordem e recebe um aviso no fim." },
  { titulo: "Caminhos de velocidades diferentes", figura: Elenco(<Cpu />, <Cable />, <HardDrive />), fala: "Os barramentos ligam as partes do computador. Memória e vídeo usam caminhos rápidos. Teclado e mouse não precisam de tanto." },
  { titulo: "A linha de montagem da CPU", figura: Elenco(<Search />, <Cog />, <Cpu />), fala: "No pipeline, uma instrução é buscada enquanto outra é decodificada e outra é executada. Cada instrução leva o mesmo tempo. O que melhora é a quantidade terminada por segundo." },
  { titulo: "Do texto ao programa", figura: Elenco(<FileCode />, <Link />, <MemoryStick />), fala: "O compilador traduz cada arquivo. O ligador junta as peças em um executável. O carregador coloca o programa na memória, e a CPU começa a executar." },
  { titulo: "Quando o resultado sai errado", figura: Elenco(<Bug />, <Search />), fala: "Se o programa roda, mas a resposta está errada, use o depurador. Ele para o programa linha a linha e mostra o valor das variáveis." },
];


const PERGUNTAS = [
  "Qual é a diferença entre o controlador e o driver?",
  "Por que a CPU não deve ficar perguntando ao disco se ele já terminou?",
  "Em que o DMA ajuda ao copiar um filme?",
  "Se um pendrive rápido copia devagar, o que pode estar limitando?",
  "Que situação do dia a dia funciona como um pipeline?",
  "Por que um desvio no programa atrapalha o pipeline?",
  "O que o ligador faz que o compilador não faz?",
  "Por que um programa em Python precisa do interpretador instalado?",
  "O programa compila, mas dá o resultado errado. Que ferramenta você usa?",
  "O que o carregador faz quando você clica no ícone de um programa?",
];

export const so03 = emPartes(
  [
    { t: "Para começar", corpo: <><h2>“No meu computador funciona.” Por que no do cliente não?</h2><p className="lead">Você entregou o programa, e o cliente ligou: não abre. Qual é a sua primeira suspeita?</p><Caso /></> },
    { t: "O que você vai aprender", corpo: <><h2>Ao final desta aula, você será capaz de</h2><Lista className="metas" itens={[<><b>Explicar</b> como o sistema conversa com um aparelho que nunca viu.</>, <><b>Comparar</b> espera ocupada, interrupção e DMA.</>, <><b>Calcular</b> quantos ciclos um pipeline economiza.</>, <><b>Descobrir</b> em que fase um programa quebrou, do código à execução.</>, <><b>Usar</b> a lógica de um depurador para achar um defeito.</>]} /></> },
    { t: "Quadrinhos: a viagem de uma tecla", corpo: <><h2>O que acontece quando você aperta a letra A?</h2><Quadrinhos quadros={[
      { figura: <Personagem icone={Keyboard} cor={2} boca="fala" />, fala: "Apertaram uma tecla aqui! É a de número 1E.", legenda: "O teclado só conhece números de teclas. Não sabe o que é a letra A." },
      { figura: <Personagem icone={Cpu} cor={4} boca="fala" />, fala: "Anotei no meu registrador. CPU, com licença!", legenda: "O controlador guarda o número e interrompe a CPU." },
      { figura: <Personagem icone={Cog} cor={3} boca="fala" />, fala: "1E? No meu manual, isso é a letra A.", legenda: "O driver lê o registrador e traduz o número." },
      { figura: <Personagem icone={AppWindow} cor={1} boca="fala" />, fala: "Obrigado! Vou entregar ao editor, que está na frente.", legenda: "O sistema operacional decide qual programa recebe a letra." },
    ]} /></> },
    { t: "Dispositivo, controlador e driver", corpo: <><h2>Quatro papéis, uma conversa</h2><p className="lead">Clique em cada um. Em qual deles está o problema quando a impressora nova não imprime?</p><Explorar duo="duo" className="pilha clic lista" rotulo="Papéis" itens={PAPEIS} /></> },
    { t: "Simulador: três formas de E/S", corpo: <><h2>O disco é lento. O que a CPU faz enquanto espera?</h2><p className="lead">O programa pediu 4 palavras do disco. Rode as três formas e compare.</p><FormasDeES /></> },
    { t: "Os caminhos dentro do computador", corpo: <><h2>Barramento: o caminho entre as partes</h2><p className="lead">É um conjunto de linhas com regras de uso. Leva endereços, dados e sinais de controle. Um computador atual tem vários, cada um com sua velocidade.</p><div className="rolar" tabIndex={0} role="group" aria-label="Esquema dos barramentos"><Placa /></div><p className="refs">Esquema simplificado. Em muitos computadores, o SSD também se liga por PCIe.</p></> },
    { t: "Simulador: corrida dos barramentos", corpo: <><h2>Quanto tempo leva para copiar?</h2><p className="lead">Escolha o arquivo e compare os caminhos.</p><CorridaDosBarramentos /><Nota titulo="Cuidado com a conta perfeita"><p>Estes são os tempos no limite de cada caminho. Na prática, demora mais, e quem manda é a parte mais lenta: um pendrive comum não fica rápido só por estar em uma porta rápida.</p></Nota></> },
    { t: "Simulador: pipelining", corpo: <><h2>Cinco instruções, uma linha de montagem</h2><p className="lead">Cada linha é uma instrução. Cada coluna é um ciclo da CPU.</p><Pipeline /></> },
    { t: "Quanto o pipeline ajuda", corpo: <><h2>Mais instruções, mais ganho. Até um limite.</h2><p className="lead">Pipeline ideal, com 5 estágios de 1 ciclo cada.</p><GanhoDoPipeline /><table className="tab"><thead><tr><th scope="col">Organização</th><th scope="col">Como trabalha</th><th scope="col">O que complica</th></tr></thead><tbody><tr><th scope="row">Uma por vez</th><td>Só busca a próxima quando termina a atual</td><td>Partes da CPU ficam paradas</td></tr><tr><th scope="row">Pipeline</th><td>Uma instrução em cada estágio</td><td>Desvios fazem perder trabalho</td></tr><tr><th scope="row">Superescalar</th><td>Várias unidades executam ao mesmo tempo</td><td>Instruções podem rodar fora de ordem, e o hardware precisa manter o resultado certo</td></tr></tbody></table></> },
    { t: "Simulador: do código à execução", corpo: <><h2>Em que fase o programa quebra?</h2><p className="lead">Escolha um defeito, combine um palpite com a turma e execute.</p><CaminhoDoCodigo /></> },
    { t: "Compilar ou interpretar", corpo: <><h2>Traduzir tudo antes ou traduzir na hora?</h2><p className="lead">As unidades de tempo são ilustrativas. Arraste e descubra quando a troca compensa.</p><CompiladoOuInterpretado /><table className="tab"><thead><tr><th scope="col" /><th scope="col">Compilador</th><th scope="col">Interpretador</th></tr></thead><tbody><tr><th scope="row">Entrega</th><td>Arquivo com instruções da máquina</td><td>Nada: executa direto</td></tr><tr><th scope="row">Para testar uma mudança</th><td>Compilar de novo</td><td>Só rodar</td></tr><tr><th scope="row">Para distribuir</th><td>Um executável por tipo de sistema e processador</td><td>O código, com o interpretador instalado</td></tr></tbody></table><p className="refs">Java e Python ficam no meio: traduzem para um código intermediário, o bytecode, que é executado por outro programa.</p></> },
    { t: "Ligação estática e dinâmica", corpo: <><h2>Levar a biblioteca junto ou usar a que está lá?</h2><Explorar rotulo="Formas de ligação" itens={[
      { botao: "Ligação estática", nota: <Nota titulo="A biblioteca vai dentro do executável" ex="Preço: arquivo maior, e uma correção na biblioteca exige gerar o programa de novo."><p>O programa não depende do que existe no computador do cliente.</p></Nota> },
      { botao: "Ligação dinâmica", nota: <Nota titulo="O programa procura a biblioteca ao executar" ex="São os arquivos .dll no Windows e .so no Linux."><p>Vários programas usam uma só cópia, e uma correção vale para todos. Preço: se ela faltar, ou se a versão for incompatível, o programa não abre.</p></Nota> },
      { botao: "Carga dinâmica", nota: <Nota titulo="Uma rotina só vai para a memória quando é chamada" ex="Bom para partes raras, como o tratamento de um erro incomum."><p>O programa começa mais leve e ocupa só o que usa.</p></Nota> },
    ]} /><h3>Volte ao cliente do começo</h3><p className="fr">O programa dele não abre e reclama de um arquivo .dll. Que pergunta você faria? Que mudança evitaria a próxima ligação?</p></> },
    { t: "Carrossel: quando o endereço é definido", corpo: <><h2>Em que lugar da memória o programa vai ficar?</h2><Carrossel rotulo="Momentos de definição do endereço" laminas={[
      { icone: ScrollText, titulo: "Na compilação", corpo: p("É como imprimir o número da cadeira no convite. Se a cadeira mudar, é preciso refazer o convite: compilar de novo.") },
      { icone: DoorOpen, titulo: "Na carga", corpo: p("Você recebe a cadeira na entrada. O carregador escolhe o lugar e acerta os endereços. Para mudar de lugar, é preciso carregar outra vez.") },
      { icone: Move, titulo: "Na execução", corpo: p("Você pode trocar de cadeira durante o evento. O hardware traduz os endereços o tempo todo. É o método da maioria dos sistemas atuais.") },
      { icone: Puzzle, titulo: "Onde isso continua", corpo: p("Essa tradução feita pelo hardware é a base da memória virtual, que você vai estudar na Unidade V.") },
    ]} /></> },
    { t: "Simulador: caça ao defeito", corpo: <><h2>O programa roda, mas a média sai errada</h2><Depurador /></> },
    { t: "Mapa mental", corpo: <><h2>Monte o mapa de memória</h2><p className="lead">Antes de abrir cada ramo, diga em voz alta o que você lembra dele.</p><MapaMental centro="Do aparelho ao programa" ramos={[
      { nome: "Entrada e saída", folhas: ["Controlador: o chip", "Driver: o tradutor", "Espera ocupada, interrupção e DMA"] },
      { nome: "Barramentos", folhas: ["Endereços, dados e controle", "PCIe, USB, SATA e memória", "A parte mais lenta manda"] },
      { nome: "Pipelining", folhas: ["Buscar, decodificar, executar", "Ciclos = estágios + instruções − 1", "Desvios custam ciclos"] },
      { nome: "Caminho do código", folhas: ["Compilador traduz", "Ligador junta", "Carregador põe na memória", "Depurador investiga"] },
    ]} /></> },
  ],
  [
    { t: "Atividades de hoje", corpo: <Roteiro tarefas={[{ nome: "Quem resolve?", modo: "Em equipe", min: 16, texto: "Responda sozinho no papel. Depois, compare com a equipe e cliquem juntos." }, { nome: "Debate", modo: "Turma toda", min: 27, texto: "A turma se divide em dois lados, argumenta e vota antes e depois." }, { nome: "Perguntas e respostas", modo: "Turma toda", min: 10, texto: "Uma pergunta sorteada por vez." }, { nome: "Questões para entregar", modo: "Individual", min: 32, texto: "No Google Sala de Aula. A questão 1 tem conta: mostre os passos." }, { nome: "Fechamento", modo: "Turma toda", min: 5, texto: "Volte ao cliente do início: que pergunta você faria a ele?" }]} /> },
    { t: "Atividade: quem resolve?", corpo: <><h2>Chamado aberto: por onde você começa?</h2><Questoes itens={CASOS} opcoes={FERRAMENTAS} convite="Primeiro, responda sozinho no papel. Depois, compare com sua equipe e cliquem juntos." /></> },
    { t: "Atividade: debate", corpo: <><h2>Tudo dentro do programa ou bibliotecas à parte?</h2><Debate tese="O sistema de uma loja deve ser entregue com todas as bibliotecas dentro do executável."
      sim={["O que aconteceu com o cliente do início da aula?", "Quem vai instalar o programa nas lojas?", "E se outro programa trocar a versão de uma biblioteca?"]}
      nao={["Quanto espaço ocupam dez programas com a mesma biblioteca?", "Uma falha de segurança foi corrigida na biblioteca. E agora?", "O que é preciso reenviar a cada pequena correção?"]}
      rodadas={["Todos votam, antes de ouvir qualquer argumento.", "Preparação dos argumentos: 10 minutos.", "Cada lado apresenta: 2 minutos.", "Cada lado responde ao outro: 2 minutos.", "Troca de lado: cada grupo diz o melhor argumento do adversário.", "Nova votação e conversa sobre o que mudou."]} /></> },
    { t: "Perguntas e respostas", corpo: <><h2>Sua vez de explicar</h2><Sorteio perguntas={PERGUNTAS} /></> },
    { t: "Questões para entregar", corpo: <SalaDeAula aula="Aula 3: OC 344 e 345" dica="Responda com suas palavras e mostre as contas. O que não terminar em sala, conclua até a data marcada na tarefa." questoes={["Um pipeline ideal tem 5 estágios de 1 ciclo. Quantos ciclos levam 10 instruções, com e sem pipeline? Qual é o ganho?", "Por que o sistema operacional usa drivers em vez de conhecer todos os aparelhos?", "Em uma cópia de um arquivo grande, por que o DMA é melhor do que uma interrupção por palavra?", "Escreva a resposta que você daria ao cliente do início da aula: explique o que pode ter acontecido e o que vai fazer."]} /> },
  ],
  [
    { t: "Verifique o que aprendeu", corpo: <><h2>Verifique o que aprendeu</h2><Questoes itens={QUIZ} convite="Quatro perguntas rápidas." /></> },
    { t: "Cartões de estudo", corpo: <><h2>Você consegue explicar?</h2><Cartoes cartoes={[
      ["Controlador", "Chip que comanda o aparelho e tem registradores para receber ordens."],
      ["Driver", "Programa que traduz os pedidos do sistema para um controlador."],
      ["DMA", "Leva os dados entre o aparelho e a memória sem ocupar a CPU a cada palavra."],
      ["Barramento", "Conjunto de linhas, com regras de uso, que liga as partes do computador."],
      ["Pipelining", "Executar instruções em estágios sobrepostos, como em uma linha de montagem."],
      ["Compilador", "Traduz o código-fonte em arquivo-objeto antes da execução."],
      ["Interpretador", "Executa o código sem gerar antes um executável."],
      ["Ligador (linker)", "Junta arquivos-objeto e bibliotecas em um executável."],
      ["Carregador (loader)", "Coloca o executável na memória e o prepara para rodar."],
      ["Depurador", "Permite parar o programa e observar suas variáveis."],
    ]} /></> },
    { t: "Resumo narrado", corpo: <><h2>A aula em seis cenas</h2><ResumoNarrado cenas={CENAS} /></> },
    { t: "Resumo", corpo: <><h2>O que levar desta aula</h2><Lista className="metas" itens={[<>O <b>driver</b> traduz, o <b>controlador</b> comanda e o <b>aparelho</b> executa.</>, <>Com <b>DMA</b>, a CPU dá a ordem e só volta no aviso de término.</>, <>No <b>pipeline</b> ideal: ciclos = estágios + instruções − 1.</>, <><b>Compilador</b> traduz, <b>ligador</b> junta, <b>carregador</b> põe na memória e <b>depurador</b> investiga.</>]} /><p className="lead"><b>Próxima aula:</b></p><Lista itens={["OC 346: Concorrência em Sistemas Monoprogramáveis e Multiprogramáveis.", "OC 347: Interrupções, Exceções, Operações de Entrada/Saída, Buffering, Spooling e Reentrância."]} /><h3>Para ler mais</h3><Lista className="refs" itens={["TANENBAUM, A. S.; BOS, H. Sistemas operacionais modernos. 4. ed. São Paulo: Pearson, 2016. Seções 1.3.1, 1.3.4, 1.3.5, 1.8.3 e 5.1.", "SILBERSCHATZ, A.; GALVIN, P. B.; GAGNE, G. Fundamentos de sistemas operacionais. 9. ed. Rio de Janeiro: LTC, 2015. Seções 1.2.3, 2.5, 2.8.1, 8.1 e 13.2."]} /></> },
  ],
);
