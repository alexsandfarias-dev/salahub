// Aula 2 de Sistemas Operacionais: OCs 342 e 343.
// Base: Tanenbaum e Bos (2016), seções 1.3 e 1.4; Silberschatz, Galvin e Gagne (2015), seções 1.2.2, 1.3, 1.4 e 1.8.
import { Building2, Car, CarFront, CreditCard, Cpu, Gauge, HeartPulse, Laptop, Layers, MemoryStick, Package, Server, Wrench } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { Botoes, Explorar, Lista, Nota, Questoes, type Questao } from "../componentes/pecas";
import { emPartes, Equipes, Roteiro, SalaDeAula, type Caso } from "../componentes/atividades";
import { Carrossel, Cartoes, Elenco, MapaMental, Personagem, Quadrinhos, ResumoNarrado, type Cena } from "../componentes/recursos";
import { Acoplamento } from "../simuladores/Acoplamento";
import { CicloDeInstrucao } from "../simuladores/CicloDeInstrucao";
import { MemoriaCache, TaxaDeAcerto } from "../simuladores/MemoriaCache";
import { Multiprogramacao } from "../simuladores/Multiprogramacao";

const TIPOS = ["Monoprogramável", "Multiprogramável", "Fortemente acoplado", "Fracamente acoplado"];
const ATIVIDADE: Questao[] = [
  { p: "No MS-DOS, você fecha o editor para poder abrir a planilha.", r: 0, c: "Isso mesmo: um programa por vez ocupa a máquina." },
  { p: "Em um computador com um só núcleo, a música toca enquanto o navegador espera a página.", r: 1, c: "Isso mesmo: a CPU atende outro programa durante a espera." },
  { p: "Os oito núcleos do seu notebook usam a mesma memória RAM.", r: 2, c: "Isso mesmo: vários processadores, uma memória em comum." },
  { p: "Cem servidores, cada um com sua memória, trocam mensagens pela rede.", r: 3, c: "Isso mesmo: cada máquina tem sua memória e seu SO." },
];
const QUIZ: Questao[] = [
  { p: "Por que a multiprogramação melhora o uso da CPU?", o: ["Porque aumenta a velocidade do processador", "Porque a CPU atende outro programa enquanto um espera", "Porque elimina as operações de E/S"], r: 1, c: "Correto: a espera de um vira tempo útil para outro." },
  { p: "Qual destas memórias mantém os dados sem energia?", o: ["Cache", "RAM", "SSD"], r: 2, c: "Correto: a memória secundária não é volátil." },
  { p: "O que é uma falta de cache (cache miss)?", o: ["O dado não está na cache e precisa vir da RAM", "A cache queimou", "O programa não tem memória para rodar"], r: 0, c: "Correto: o dado é buscado na RAM e copiado para a cache." },
  { p: "Um sistema de tempo real é, antes de tudo, aquele que…", o: ["responde dentro do prazo", "é o mais rápido de todos", "funciona pela internet"], r: 0, c: "Correto: o que importa é cumprir o prazo, sempre." },
];
const notas = (x: string[][]) => x.map(([botao, titulo, texto, ex]) => ({ botao, nota: <Nota titulo={titulo} ex={ex}><p>{texto}</p></Nota> }));

const USO = notas([
  ["Monoprogramável", "Um programa por vez", "O programa em execução ocupa a máquina inteira: processador, memória e dispositivos. Se ele espera o disco, todos esperam.", "Também chamado de monotarefa. Exemplo: MS-DOS."],
  ["Multiprogramável", "Vários programas na memória", "O SO mantém vários programas carregados e troca de um para outro. Com uma única CPU, só um executa a cada instante, mas todos avançam.", "Também chamado de multitarefa. Exemplos: Windows, Linux, macOS e Android."],
  ["Múltiplos processadores", "Execução ao mesmo tempo, de verdade", "Há dois ou mais processadores, ou núcleos. Enquanto um executa um programa, outro executa outro.", "Exemplos: notebook com vários núcleos e grupos de servidores ligados em rede."],
]);
const METAS = notas([
  ["Lote (batch)", "Produzir mais", "As tarefas entram em uma fila e rodam sem conversar com o usuário. O que importa é quanto trabalho termina no fim do período.", "Exemplo: fechar a folha de pagamento durante a madrugada."],
  ["Tempo compartilhado", "Responder a todos", "Cada programa recebe uma pequena fatia de tempo da CPU. A troca é tão rápida que cada usuário tem a sensação de ter a máquina só para si.", "Exemplo: seu computador com navegador, música e editor abertos."],
  ["Tempo real", "Cumprir o prazo", "A resposta precisa chegar dentro de um limite. Em um sistema crítico, uma resposta certa, mas atrasada, é uma falha.", "Exemplos: airbag, marca-passo e controle industrial."],
]).map((x, i) => ({ ...x, botao: { rotulo: <b>{x.botao}</b>, className: `cam ${["c1", "c2", "c4"][i]}` } }));
const PARTES = notas([
  ["Processador (CPU)", "Processador", "Busca e executa as instruções. Tem uma unidade de controle, que comanda, uma unidade lógica e aritmética, que calcula, e registradores, que guardam o que está em uso.", "É onde o programa acontece."],
  ["Memória", "Memória principal", "Guarda as instruções e os dados dos programas abertos. Cada posição tem um endereço.", "É volátil: sem energia, o conteúdo se perde."],
  ["Entrada e saída", "Entrada e saída", "Liga o computador ao mundo: teclado, tela, disco e rede.", "O SSD e o HD entram aqui: são a memória secundária."],
  ["Barramento", "Barramento", "Conjunto de linhas que leva dados, endereços e sinais de controle entre as partes.", "Você vai ver em detalhe na próxima aula."],
]).map((x, i) => (i === 3 ? { ...x, botao: { rotulo: x.botao, className: "bus" } } : x));
const HIERARQUIA = [
  ["Registradores", "cerca de 0,3 ns", "menos de 1 segundo", "Ficam dentro do processador e guardam o que está em uso agora. São poucos e perdem o conteúdo sem energia."],
  ["Cache", "cerca de 1 ns", "1 segundo", "Guarda cópias do que a CPU usou há pouco. Tem alguns megabytes e perde o conteúdo sem energia."],
  ["Memória principal (RAM)", "cerca de 100 ns", "quase 2 minutos", "Guarda os programas abertos e seus dados. Tem alguns gigabytes e perde o conteúdo sem energia."],
  ["SSD", "cerca de 50 µs", "quase 14 horas", "Memória secundária: guarda arquivos e programas mesmo sem energia."],
  ["Disco rígido (HD)", "cerca de 5 ms", "quase 2 meses", "Memória secundária com partes que giram. É barata por byte, mas muito mais lenta."],
].map(([nome, tempo, humano, texto], i) => ({
  botao: { rotulo: nome, style: { "--l": `${44 + i * 14}%` } as CSSProperties },
  nota: <Nota titulo={nome}><p>{texto}</p><div className="nums mt-3.5"><div><b>{humano}</b><span>se 1 nanossegundo durasse 1 segundo</span></div></div><p>Tempo de acesso: {tempo}. É uma ordem de grandeza, que varia conforme o equipamento.</p></Nota>,
}));

const RESPOSTAS = ["Já foi assim. Nos primeiros computadores, a CPU ficava parada durante a espera.", "Isso mesmo, nos sistemas atuais. Mas nem sempre foi assim.", "Não: a velocidade da rede não depende disso. A CPU pode fazer algo mais útil."];
function Palpite() {
  const [i, setI] = useState(-1);
  return (
    <>
      <Botoes rotulo="Palpites" opcoes={["Fica parada, esperando", "Atende outros programas", "Ajuda a internet a ir mais rápido"]} valor={i} aoMudar={setI} />
      {i >= 0 && <Nota titulo={RESPOSTAS[i]} ex="Nesta aula, você vai ver como o SO aproveita esse tempo e por que a memória também precisa de truques para acompanhar a CPU."><p>Em 1 segundo, um núcleo de 3 GHz tem 3 bilhões de ciclos. Deixá-lo parado é um desperdício enorme.</p></Nota>}
    </>
  );
}

const CENAS: Cena[] = [
  { titulo: "Um por vez ou vários", figura: Elenco(<Cpu />, <Layers />), fala: "No sistema monoprogramável, um programa ocupa a máquina. No multiprogramável, a CPU atende outro programa enquanto um espera." },
  { titulo: "Três objetivos", figura: Elenco(<Package />, <Laptop />, <HeartPulse />), fala: "O lote busca produzir mais. O tempo compartilhado busca responder a todos. O tempo real precisa cumprir o prazo." },
  { titulo: "Mais de um processador", figura: Elenco(<Cpu />, <Cpu />, <Server />), fala: "No sistema fortemente acoplado, os processadores dividem a mesma memória. No fracamente acoplado, cada computador tem a sua, e eles conversam pela rede." },
  { titulo: "O ciclo da CPU", figura: Elenco(<MemoryStick />, <Cpu />), fala: "A CPU busca a instrução na memória, decodifica e executa. Depois começa tudo de novo, bilhões de vezes por segundo." },
  { titulo: "Perto é rápido", figura: Elenco(<Cpu />, <Gauge />, <MemoryStick />), fala: "Quanto mais perto da CPU, mais rápida e menor é a memória. A cache funciona porque os programas reutilizam dados recentes e vizinhos." },
];
const l = (x: string) => <p>{x}</p>;


const TEMAS: Caso[] = [
  { icone: Package, titulo: "Sistema em lote", texto: "Tarefas parecidas são reunidas e executadas em sequência, sem ninguém interagindo.", pontos: ["Que trabalhos podem esperar até a madrugada?", "O que importa mais: a resposta imediata ou a quantidade de trabalho?", "O que acontece se uma tarefa do lote falhar?"] },
  { icone: Laptop, titulo: "Tempo compartilhado", texto: "Várias pessoas ou programas usam a mesma máquina, em fatias curtas de tempo.", pontos: ["Por que cada um tem a sensação de estar sozinho?", "O que se percebe quando há programas demais abertos?", "O que a CPU gasta a cada troca?"] },
  { icone: HeartPulse, titulo: "Tempo real", texto: "A resposta precisa chegar dentro de um prazo.", pontos: ["Que prazo, se perdido, causa um acidente?", "E que prazo, se perdido, só incomoda?", "Rápido e no prazo são a mesma coisa?"] },
  { icone: Cpu, titulo: "Fortemente acoplado", texto: "Vários processadores ou núcleos dividem a mesma memória.", pontos: ["Onde isso existe na sala de aula agora?", "Por que oito núcleos não deixam tudo oito vezes mais rápido?", "O que acontece se a memória comum falhar?"] },
  { icone: Server, titulo: "Fracamente acoplado", texto: "Computadores completos, cada um com sua memória, trabalham juntos pela rede.", pontos: ["Que serviço da internet precisa de muitas máquinas?", "O que acontece quando uma delas falha?", "O que a rede acrescenta de custo e demora?"] },
];

export const so02 = emPartes(
  [
    { t: "Para começar", corpo: <><h2>Uma página demora 1 segundo para carregar. O que a CPU faz enquanto isso?</h2><p className="lead">Escolha o que você acha. Não vale nota.</p><Palpite /></> },
    { t: "O que você vai aprender", corpo: <><h2>Ao final desta aula, você será capaz de</h2><Lista className="metas" itens={[<><b>Classificar</b> um SO pela forma como ele usa o processador.</>, <><b>Explicar</b> por que a multiprogramação aproveita melhor a CPU.</>, <><b>Distinguir</b> sistemas forte e fracamente acoplados.</>, <><b>Descrever</b> como a CPU executa uma instrução.</>, <><b>Relacionar</b> a hierarquia de memória e a cache ao desempenho.</>]} /></> },
    { t: "Tipos de SO", corpo: <><h2>Quantos programas e quantos processadores?</h2><p className="lead">Essas duas perguntas separam os três grandes tipos de sistema operacional.</p><Explorar rotulo="Tipos" itens={USO} /></> },
    { t: "Quadrinhos: a oficina que não para", corpo: <><h2>Um mecânico, dois carros</h2><Quadrinhos quadros={[
      { figura: <Personagem icone={Wrench} cor={1} boca="fala" />, fala: "Este carro precisa de uma peça. Chega às 15 h.", legenda: "A CPU executa um programa, que pede dados ao disco." },
      { figura: <Personagem icone={Car} cor={2} />, fala: "Tudo bem, eu espero aqui.", legenda: "O programa fica aguardando a E/S. Ele não precisa da CPU agora." },
      { figura: <Personagem icone={CarFront} cor={3} boca="fala" />, fala: "Enquanto isso, troca o meu óleo?", legenda: "Outro programa, que já estava na memória, está pronto." },
      { figura: <Personagem icone={Wrench} cor={1} boca="fala" />, fala: "Claro! Parado é que eu não fico.", legenda: "Isso é multiprogramação: a espera de um vira trabalho para outro." },
    ]} /><p className="fr">E se só houvesse uma vaga na oficina? Que parte do computador essa vaga representa?</p></> },
    { t: "Simulador: multiprogramação", corpo: <><h2>Dois programas, uma CPU: vale a pena alternar?</h2><p className="lead">CPU: o programa está calculando. E/S: está esperando o disco ou a rede.</p><Multiprogramacao /></> },
    { t: "Lote, tempo compartilhado e tempo real", corpo: <><h2>Multiprogramáveis: cada um com seu objetivo</h2><p className="lead">Clique em cada tipo e compare o que ele prioriza.</p><Explorar duo="duo inv" className="pilha clic lista" rotulo="Tipos de multiprogramáveis" itens={METAS} /></> },
    { t: "Carrossel: sistemas que você não vê", corpo: <><h2>Onde mais há um sistema operacional?</h2><p className="lead">Antes de passar as lâminas, liste com sua equipe cinco aparelhos com SO que não sejam computador nem celular.</p><Carrossel rotulo="Lugares com sistema operacional" laminas={[
      { icone: Building2, titulo: "Grande porte", corpo: l("Bancos e companhias aéreas usam máquinas feitas para um volume enorme de E/S. Elas combinam lotes, transações e tempo compartilhado.") },
      { icone: Server, titulo: "Servidores", corpo: l("Atendem muitas pessoas pela rede ao mesmo tempo: sites, arquivos e impressão.") },
      { icone: Car, titulo: "Embarcados", corpo: l("Estão em carros, televisores e fornos de micro-ondas. Em geral, só rodam o que veio de fábrica.") },
      { icone: HeartPulse, titulo: "Tempo real", corpo: l("Controlam robôs, aviões e equipamentos médicos. Uma resposta fora do prazo pode ser um acidente.") },
      { icone: CreditCard, titulo: "Cartões com chip", corpo: l("Até um cartão pode ter um pequeno processador, com limites severos de memória e energia.") },
    ]} /></> },
    { t: "Forte ou fracamente acoplado", corpo: <><h2>Vários processadores: uma memória ou muitas?</h2><Acoplamento /></> },
    { t: "Mais processadores, mais velocidade?", corpo: <><h2>Dois processadores fazem o dobro do trabalho?</h2><p className="lead">Pense em dez pessoas na mesma cozinha. O jantar sai dez vezes mais rápido?</p><div className="dois"><div><h3>O que melhora</h3><p>Mais trabalho no mesmo tempo, recursos divididos e menos risco: se um processador falha, os outros podem assumir.</p></div><div><h3>O que atrapalha</h3><p>É preciso combinar quem faz o quê e disputar a memória. Com N processadores, o ganho fica abaixo de N vezes.</p></div></div><table className="tab"><thead><tr><th scope="col">Organização</th><th scope="col">Quem manda</th><th scope="col">Onde se vê</th></tr></thead><tbody><tr><th scope="row">Simétrica (SMP)</th><td>Todos são iguais e executam qualquer tarefa do SO</td><td>Notebooks, celulares e servidores atuais</td></tr><tr><th scope="row">Assimétrica</th><td>Um processador principal distribui o trabalho</td><td>Sistemas antigos ou especializados</td></tr></tbody></table></> },
    { t: "Dentro do computador", corpo: <><h2>Três partes e um caminho entre elas</h2><p className="lead">Hardware é a parte física. Software são os programas que dizem o que ela deve fazer. Clique em cada parte.</p><Explorar duo="duo" className="placa" rotulo="Partes do computador" itens={PARTES} /></> },
    { t: "Simulador: ciclo de instrução", corpo: <><h2>Buscar, decodificar, executar. E repetir.</h2><p className="lead">Este programa soma dois números. Avance e acompanhe a CPU.</p><CicloDeInstrucao /></> },
    { t: "Hierarquia de memória", corpo: <><h2>Rápida, grande e barata: escolha duas</h2><p className="lead">Quanto mais perto da CPU, mais rápida, menor e mais cara por byte. Clique em cada nível.</p><Explorar duo="duo" className="pir" rotulo="Níveis de memória" inicial={2} itens={HIERARQUIA} /></> },
    { t: "Simulador: memória cache", corpo: <><h2>Por que a cache acerta tanto?</h2><p className="lead">Esta cache guarda 4 blocos, com 4 endereços vizinhos em cada um. Quando enche, sai o bloco usado há mais tempo.</p><MemoriaCache /></> },
    { t: "Quanto a cache ajuda", corpo: <><h2>Poucos pontos de acerto fazem muita diferença</h2><p className="lead">Neste exemplo, um acerto leva 4 ns. Uma falta leva 104 ns no total: 4 ns para procurar na cache e 100 ns para buscar na RAM.</p><TaxaDeAcerto /></> },
    { t: "Mapa mental", corpo: <><h2>Monte o mapa de memória</h2><p className="lead">Antes de abrir cada ramo, diga em voz alta o que você lembra dele.</p><MapaMental centro="Tipos de SO e hardware" ramos={[
      { nome: "Quantos programas", folhas: ["Monoprogramável: um", "Multiprogramável: vários", "Lote, tempo compartilhado e tempo real"] },
      { nome: "Quantos processadores", folhas: ["Forte: memória comum", "Fraco: ligados em rede", "N processadores não dão N vezes"] },
      { nome: "CPU", folhas: ["Buscar, decodificar, executar", "Contador aponta a próxima"] },
      { nome: "Memória", folhas: ["Registradores, cache, RAM, SSD, HD", "Volátil perde sem energia", "Localidade faz a cache acertar"] },
    ]} /></> },
  ],
  [
    { t: "Atividades de hoje", corpo: <Roteiro tarefas={[{ nome: "Questionário rápido", modo: "Individual", min: 8, texto: "Quatro perguntas para ver o que ficou claro." }, { nome: "Que tipo é?", modo: "Em dupla", min: 10, texto: "Classifiquem os quatro casos e expliquem um deles à turma." }, { nome: "Seminário relâmpago", modo: "Em equipe", min: 38, texto: "18 minutos para preparar. Depois, 3 minutos por equipe e 1 para a pergunta." }, { nome: "Questões para entregar", modo: "Individual", min: 29, texto: "No Google Sala de Aula. A questão 3 tem conta: mostre os passos." }, { nome: "Fechamento", modo: "Turma toda", min: 5, texto: "Cada equipe diz o que aprendeu com a apresentação de outra." }]} /> },
    { t: "Verifique o que aprendeu", corpo: <><h2>Verifique o que aprendeu</h2><Questoes itens={QUIZ} convite="Quatro perguntas rápidas." /></> },
    { t: "Atividade: que tipo é?", corpo: <><h2>Que tipo de sistema aparece em cada situação?</h2><Questoes itens={ATIVIDADE} opcoes={TIPOS} convite="Discuta com um colega antes de clicar." /></> },
    { t: "Atividade em equipe: seminário relâmpago", corpo: <><h2>Três minutos para ensinar a turma</h2><p className="lead">Cada equipe apresenta um tipo de sistema. Todos falam. Vale desenhar no quadro ou encenar.</p><Equipes casos={TEMAS} pontos="Para orientar o preparo" entrega={["O que é, em uma frase que a sua família entenderia.", "Um exemplo real, diferente dos que vimos na aula.", "O que se ganha e o que se perde com esse tipo de sistema.", "Uma pergunta para a turma responder."]} /></> },
    { t: "Questões para entregar", corpo: <SalaDeAula aula="Aula 2: OC 342 e 343" dica="Responda com suas palavras e mostre as contas. O que não terminar em sala, conclua até a data marcada na tarefa." questoes={["Por que a multiprogramação melhora o uso da CPU? Use um exemplo seu.", "Um cluster de servidores é forte ou fracamente acoplado? Por quê?", "A cache responde em 2 ns e a falta custa 102 ns no total. Com 95% de acertos, qual é o tempo médio de acesso?", "Por que não fazer toda a memória do computador com a tecnologia da cache?"]} /> },
  ],
  [
    { t: "Cartões de estudo", corpo: <><h2>Você consegue explicar?</h2><Cartoes cartoes={[
      ["Monoprogramável", "Um programa por vez ocupa a máquina inteira."],
      ["Multiprogramável", "Vários programas na memória dividem a CPU."],
      ["Tempo real", "Sistema em que a resposta precisa chegar dentro do prazo."],
      ["Fortemente acoplado", "Vários processadores com a mesma memória."],
      ["Fracamente acoplado", "Computadores com memória própria, ligados em rede."],
      ["SMP", "Multiprocessamento em que todos os processadores são iguais."],
      ["Registrador", "Memória dentro da CPU, muito rápida e muito pequena."],
      ["Cache", "Guarda cópias do que foi usado há pouco, para reler mais rápido."],
      ["Memória volátil", "Perde o conteúdo quando falta energia."],
    ]} /></> },
    { t: "Resumo narrado", corpo: <><h2>A aula em cinco cenas</h2><ResumoNarrado cenas={CENAS} /></> },
    { t: "Resumo", corpo: <><h2>O que levar desta aula</h2><Lista className="metas" itens={[<><b>Monoprogramável:</b> um programa por vez. <b>Multiprogramável:</b> a CPU atende outro enquanto um espera.</>, <><b>Fortemente acoplado:</b> memória compartilhada. <b>Fracamente acoplado:</b> cada máquina com a sua, ligadas em rede.</>, <>A CPU repete o ciclo: <b>buscar, decodificar e executar</b>.</>, <>A <b>cache</b> funciona porque os programas reutilizam dados recentes e vizinhos.</>]} /><p className="lead"><b>Próxima aula:</b></p><Lista itens={["OC 344: Dispositivos de Entrada e Saída, Barramento, Pipelining.", "OC 345: Tradutor, Interpretador, Linker, Loader e Depurador."]} /><h3>Para ler mais</h3><Lista className="refs" itens={["TANENBAUM, A. S.; BOS, H. Sistemas operacionais modernos. 4. ed. São Paulo: Pearson, 2016. Seções 1.3 e 1.4.", "SILBERSCHATZ, A.; GALVIN, P. B.; GAGNE, G. Fundamentos de sistemas operacionais. 9. ed. Rio de Janeiro: LTC, 2015. Seções 1.2.2, 1.3, 1.4 e 1.8."]} /></> },
  ],
);
