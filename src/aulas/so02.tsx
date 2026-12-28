// Aula 2 de Sistemas Operacionais: OCs 342 e 343.
import { useState, type CSSProperties } from "react";
import { Botoes, Explorar, LinkLivro, Lista, Nota, Questoes, type Questao } from "../componentes/pecas";
import { so } from "../dados/so";
import { Acoplamento } from "../simuladores/Acoplamento";
import { CicloDeInstrucao } from "../simuladores/CicloDeInstrucao";
import { MemoriaCache, TaxaDeAcerto } from "../simuladores/MemoriaCache";
import { Multiprogramacao } from "../simuladores/Multiprogramacao";
import type { Etapa } from "../tipos";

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
  ["SSD", "cerca de 100 µs", "pouco mais de 1 dia", "Memória secundária: guarda arquivos e programas mesmo sem energia."],
  ["Disco rígido (HD)", "cerca de 10 ms", "quase 4 meses", "Memória secundária com partes que giram. É barata por byte, mas muito mais lenta."],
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

export const so02: Etapa[] = [
  { t: "Para começar", corpo: <><h2>Uma página demora 1 segundo para carregar. O que a CPU faz enquanto isso?</h2><p className="lead">Escolha o que você acha. Não vale nota.</p><Palpite /></> },
  { t: "O que você vai aprender", corpo: <><h2>Ao final desta aula, você será capaz de</h2><Lista className="metas" itens={[<><b>Classificar</b> um SO pela forma como ele usa o processador.</>, <><b>Explicar</b> por que a multiprogramação aproveita melhor a CPU.</>, <><b>Distinguir</b> sistemas forte e fracamente acoplados.</>, <><b>Descrever</b> como a CPU executa uma instrução.</>, <><b>Relacionar</b> a hierarquia de memória e a cache ao desempenho.</>]} /></> },
  { t: "Tipos de SO", corpo: <><h2>Quantos programas e quantos processadores?</h2><p className="lead">Essas duas perguntas separam os três grandes tipos de sistema operacional.</p><Explorar rotulo="Tipos" itens={USO} /></> },
  { t: "Simulador: multiprogramação", corpo: <><h2>Dois programas, uma CPU: vale a pena alternar?</h2><p className="lead">CPU: o programa está calculando. E/S: está esperando o disco ou a rede.</p><Multiprogramacao /></> },
  { t: "Lote, tempo compartilhado e tempo real", corpo: <><h2>Multiprogramáveis: cada um com seu objetivo</h2><p className="lead">Clique em cada tipo e compare o que ele prioriza.</p><Explorar duo="duo inv" className="pilha clic lista" rotulo="Tipos de multiprogramáveis" itens={METAS} /></> },
  { t: "Forte ou fracamente acoplado", corpo: <><h2>Vários processadores: uma memória ou muitas?</h2><Acoplamento /></> },
  { t: "Dentro do computador", corpo: <><h2>Três partes e um caminho entre elas</h2><p className="lead">Hardware é a parte física. Software são os programas que dizem o que ela deve fazer. Clique em cada parte.</p><Explorar duo="duo" className="placa" rotulo="Partes do computador" itens={PARTES} /></> },
  { t: "Simulador: ciclo de instrução", corpo: <><h2>Buscar, decodificar, executar. E repetir.</h2><p className="lead">Este programa soma dois números. Avance e acompanhe a CPU.</p><CicloDeInstrucao /></> },
  { t: "Hierarquia de memória", corpo: <><h2>Rápida, grande e barata: escolha duas</h2><p className="lead">Quanto mais perto da CPU, mais rápida, menor e mais cara por byte. Clique em cada nível.</p><Explorar duo="duo" className="pir" rotulo="Níveis de memória" inicial={2} itens={HIERARQUIA} /></> },
  { t: "Simulador: memória cache", corpo: <><h2>Por que a cache acerta tanto?</h2><p className="lead">Esta cache guarda 4 blocos, com 4 endereços vizinhos em cada um. Quando enche, sai o bloco usado há mais tempo.</p><MemoriaCache /></> },
  { t: "Quanto a cache ajuda", corpo: <><h2>Poucos pontos de acerto fazem muita diferença</h2><p className="lead">Neste exemplo, um acerto leva 4 ns. Uma falta leva 104 ns no total: 4 ns para procurar na cache e 100 ns para buscar na RAM.</p><TaxaDeAcerto /></> },
  { t: "Atividade: que tipo é?", corpo: <><h2>Que tipo de sistema aparece em cada situação?</h2><Questoes itens={ATIVIDADE} opcoes={TIPOS} convite="Discuta com um colega antes de clicar." /></> },
  { t: "Verifique o que aprendeu", corpo: <><h2>Verifique o que aprendeu</h2><Questoes itens={QUIZ} convite="Quatro perguntas rápidas." /></> },
  { t: "Questões para entregar", corpo: <><h2>Questões para entregar</h2><p className="lead">Responda com suas palavras e mostre as contas.</p><Lista ordem className="disc" itens={["Por que a multiprogramação melhora o uso da CPU? Use um exemplo seu.", "Um cluster de servidores é forte ou fracamente acoplado? Por quê?", "A cache responde em 2 ns e a falta custa 102 ns no total. Com 95% de acertos, qual é o tempo médio de acesso?", "Por que não fazer toda a memória do computador com a tecnologia da cache?"]} /></> },
  { t: "Resumo", corpo: <><h2>O que levar desta aula</h2><Lista className="metas" itens={[<><b>Monoprogramável:</b> um programa por vez. <b>Multiprogramável:</b> a CPU atende outro enquanto um espera.</>, <><b>Fortemente acoplado:</b> memória compartilhada. <b>Fracamente acoplado:</b> cada máquina com a sua, ligadas em rede.</>, <>A CPU repete o ciclo: <b>buscar, decodificar e executar</b>.</>, <>A <b>cache</b> funciona porque os programas reutilizam dados recentes e vizinhos.</>]} /><p className="lead"><b>Próxima aula:</b> dispositivos, barramento e o caminho do código até a execução.</p><h3>Para ler mais</h3><Lista className="refs" itens={[<>MAZIERO, C. A. Sistemas operacionais: conceitos e mecanismos. Curitiba: DINF/UFPR, 2019. Seções 1.3, 2.2 e 4.3. <LinkLivro url={so.livro} /></>, "MACHADO, F. B.; MAIA, L. P. Arquitetura de sistemas operacionais. 4. ed. Rio de Janeiro: LTC.", "SILBERSCHATZ, A.; GALVIN, P. B.; GAGNE, G. Fundamentos de sistemas operacionais. 8. ed. Rio de Janeiro: LTC, 2014."]} /></> },
];
