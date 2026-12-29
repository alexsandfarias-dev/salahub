// Aula 4 de Sistemas Operacionais: OCs 346 e 347.
// Base: Tanenbaum e Bos (2016), seções 1.2.3, 2.1.7, 5.1.5, 5.3.2, 5.3.3 e 5.3.4; Silberschatz, Galvin e Gagne (2015), seções 1.2.1, 1.4, 3.2.3, 8.5.4, 13.2.2 e 13.4.
import { AppWindow, BellOff, BookOpenText, ChefHat, CircleAlert, Copy, Cpu, Film, HardDrive, Layers, ListOrdered, Phone, Printer, RefreshCw, Repeat, Save, Wifi } from "lucide-react";
import { useState } from "react";
import { Botoes, Explorar, Lista, Nota, Questoes, type Questao } from "../componentes/pecas";
import { Carrossel, Cartoes, Elenco, MapaMental, Personagem, Quadrinhos, ResumoNarrado, type Cena } from "../componentes/recursos";
import { BufferDeVideo, Impressora, MemoriaDoEditor, Reentrancia } from "../simuladores/BufferESpool";
import { Concorrencia, UsoDaCpu } from "../simuladores/Concorrencia";
import { PassoDaInterrupcao } from "../simuladores/Interrupcao";
import type { Etapa } from "../tipos";

const PALPITES = ["Parece, mas não. Com um só núcleo, só um programa executa a cada instante.", "Isso mesmo. A troca é tão rápida que você não percebe.", "Não. Se fosse assim, a música pararia a cada letra digitada."];
function Palpite() {
  const [i, setI] = useState(-1);
  return (
    <>
      <Botoes rotulo="Palpites" opcoes={["Os três executam ao mesmo tempo", "Eles se revezam muito rápido", "Um espera o outro terminar"]} valor={i} aoMudar={setI} />
      {i >= 0 && <Nota titulo={PALPITES[i]} ex="Nesta aula, você vai ver quem avisa a CPU que é hora de trocar e o que precisa ser guardado para ninguém se perder."><p>O nome disso é concorrência.</p></Nota>}
    </>
  );
}

const TIPOS = ["Interrupção", "Exceção", "Chamada de sistema"];
const EVENTOS: Questao[] = [
  { p: "O cliente clicou com o mouse enquanto o programa calculava.", r: 0, c: "Isso mesmo: o sinal veio de um dispositivo, fora do programa." },
  { p: "O programa dividiu o total por zero vendedores.", r: 1, c: "Isso mesmo: a própria instrução causou o problema." },
  { p: "O aplicativo pediu ao sistema para abrir um arquivo.", r: 2, c: "Isso mesmo: é um pedido feito de propósito pelo programa." },
  { p: "A placa de rede avisou que chegou um pacote.", r: 0, c: "Isso mesmo: o aviso veio do hardware, a qualquer momento." },
  { p: "Um programa tentou usar uma área de memória que não é dele.", r: 1, c: "Isso mesmo: o hardware detecta o acesso proibido, e o SO decide o que fazer." },
  { p: "O disco terminou de ler o bloco pedido.", r: 0, c: "Isso mesmo: o controlador avisa que terminou." },
];
const QUIZ: Questao[] = [
  { p: "Um computador com um só núcleo pode ter concorrência?", o: ["Sim, porque os programas se revezam", "Não, porque precisa de dois núcleos", "Só se tiver muita memória"], r: 0, c: "Correto: há concorrência, mas não paralelismo." },
  { p: "Para que serve o vetor de interrupções?", o: ["Guardar os arquivos abertos", "Indicar o endereço da rotina de cada evento", "Aumentar a velocidade da CPU"], r: 1, c: "Correto: o número do evento leva direto à rotina certa." },
  { p: "Qual é a diferença entre buffer e cache?", o: ["São dois nomes para a mesma coisa", "O buffer pode ter a única cópia do dado; a cache guarda sempre uma cópia", "O buffer fica no disco; a cache, na impressora"], r: 1, c: "Correto: se a cache se perder, o original continua em outro lugar." },
  { p: "Uma rotina reentrante é aquela que…", o: ["pode ser chamada de novo antes de terminar a primeira chamada", "nunca termina", "só funciona com um usuário"], r: 0, c: "Correto: cada chamada tem seus próprios dados." },
];
const CENAS: Cena[] = [
  { titulo: "Avançar juntos não é executar juntos", figura: Elenco(<AppWindow />, <Repeat />, <Film />), fala: "Concorrência é ter várias tarefas em andamento no mesmo período. Paralelismo é executar no mesmo instante, e exige mais de um núcleo." },
  { titulo: "Guardar para voltar", figura: Elenco(<Cpu />, <Save />), fala: "Para trocar de programa, o sistema salva o contexto de quem sai e restaura o de quem entra. Assim, cada um continua do ponto exato em que parou." },
  { titulo: "O sinal que faz a CPU parar", figura: Elenco(<HardDrive />, <CircleAlert />, <Cpu />), fala: "A interrupção vem de um dispositivo. A exceção nasce na própria instrução, como uma divisão por zero. Nos dois casos, o vetor indica qual rotina atende." },
  { titulo: "Um lugar para esperar", figura: Elenco(<Wifi />, <Layers />, <Film />), fala: "O buffer guarda dados por pouco tempo, para juntar quem produz e quem consome em velocidades diferentes." },
  { titulo: "Um documento de cada vez", figura: Elenco(<ListOrdered />, <Printer />), fala: "No spooling, cada programa grava sua impressão no disco. A impressora recebe um documento inteiro por vez, e nada se mistura." },
  { titulo: "O mesmo código, dados separados", figura: Elenco(<Copy />, <AppWindow />, <AppWindow />), fala: "Código reentrante não muda durante a execução. Cada chamada usa os próprios dados, e várias pessoas podem compartilhar uma só cópia." },
];
const t = (x: string) => <p>{x}</p>;

export const so04: Etapa[] = [
  { t: "Para começar", corpo: <><h2>Você digita, ouve música e baixa um arquivo. Com um só núcleo, como?</h2><p className="lead">Escolha a explicação que parece mais certa.</p><Palpite /></> },
  { t: "O que você vai aprender", corpo: <><h2>Ao final desta aula, você será capaz de</h2><Lista className="metas" itens={[<><b>Diferenciar</b> concorrência de paralelismo.</>, <><b>Estimar</b> quantos programas mantêm a CPU ocupada.</>, <><b>Descrever</b> o que acontece em uma interrupção, passo a passo.</>, <><b>Classificar</b> eventos em interrupção, exceção ou chamada de sistema.</>, <><b>Escolher</b> entre buffer e spool para resolver um problema.</>, <><b>Reconhecer</b> uma rotina que falha quando é compartilhada.</>]} /></> },
  { t: "Simulador: concorrência e paralelismo", corpo: <><h2>Três programas abertos. Quantos executam agora?</h2><p className="lead">Rode com um núcleo e depois com dois.</p><Concorrencia /></> },
  { t: "Quadrinhos: o ponto da receita", corpo: <><h2>Como parar sem se perder?</h2><Quadrinhos quadros={[
    { figura: <Personagem icone={ChefHat} cor={1} boca="fala" />, fala: "Já pus 3 ovos e 2 xícaras de farinha.", legenda: "A CPU executa um programa, uma instrução por vez." },
    { figura: <Personagem icone={Phone} cor={2} boca="fala" />, fala: "Trim! Trim! É da entrega!", legenda: "Chega uma interrupção." },
    { figura: <Personagem icone={BookOpenText} cor={3} boca="fala" />, fala: "Anote: parei no passo 5, com 3 ovos.", legenda: "O contexto é salvo: onde parou e com quais valores." },
    { figura: <Personagem icone={ChefHat} cor={1} />, fala: "Passo 5... pronto, continuando!", legenda: "O contexto é restaurado. O bolo nem percebe." },
  ]} /><p className="fr">E se ela não anotasse? Diga a um colega o que poderia dar errado no bolo. E no programa?</p></> },
  { t: "Simulador: quantos programas na memória?", corpo: <><h2>Um programa espera muito. Quantos são precisos?</h2><p className="lead">Arraste até a CPU ficar ocupada em quase todo o tempo.</p><UsoDaCpu /></> },
  { t: "Simulador: por dentro de uma interrupção", corpo: <><h2>O disco terminou. E agora?</h2><p className="lead">Avance e acompanhe o contador, a pilha e o vetor. Os endereços são ilustrativos.</p><PassoDaInterrupcao /></> },
  { t: "Interrupção, exceção e chamada", corpo: <><h2>Três motivos para chamar o sistema operacional</h2><Explorar rotulo="Tipos de evento" itens={[
    { botao: "Interrupção", nota: <Nota titulo="Vem de fora do programa" ex="Exemplos: tecla, pacote da rede, fim de uma leitura do disco."><p>Um dispositivo envia o sinal. Pode acontecer a qualquer momento, sem relação com a instrução em execução.</p></Nota> },
    { botao: "Exceção", nota: <Nota titulo="Nasce na instrução em execução" ex="Exemplos: divisão por zero e acesso a uma área de memória proibida."><p>A CPU detecta algo que não pode continuar daquele jeito. O sistema pode corrigir, avisar o programa ou encerrá-lo.</p></Nota> },
    { botao: "Chamada de sistema", nota: <Nota titulo="É um pedido de propósito" ex="Exemplos: abrir um arquivo ou criar um processo. É o tema da próxima aula."><p>O programa usa uma instrução especial para pedir um serviço ao sistema operacional.</p></Nota> },
  ]} /><table className="tab"><thead><tr><th scope="col" /><th scope="col">Quem causa</th><th scope="col">Dá para prever?</th></tr></thead><tbody><tr><th scope="row">Interrupção</th><td>Um dispositivo</td><td>Não</td></tr><tr><th scope="row">Exceção</th><td>A instrução, por um problema</td><td>Sim: com os mesmos dados, acontece no mesmo ponto</td></tr><tr><th scope="row">Chamada</th><td>O programa, por escolha</td><td>Sim: está no código</td></tr></tbody></table></> },
  { t: "Carrossel: e se chegarem várias?", corpo: <><h2>Interrupções também disputam atenção</h2><Carrossel rotulo="Organização das interrupções" laminas={[
    { icone: ListOrdered, titulo: "Prioridade", corpo: t("Se duas chegam juntas, a mais importante passa na frente. Uma de prioridade alta pode até interromper o atendimento de outra mais baixa.") },
    { icone: BellOff, titulo: "Mascarar", corpo: t("Em trechos delicados, a CPU deixa os avisos comuns esperando. É como pôr o celular no silencioso durante uma prova.") },
    { icone: CircleAlert, titulo: "Não mascarável", corpo: t("Alguns avisos não aceitam espera, como um erro grave de memória. É o alarme de incêndio: toca mesmo no silencioso.") },
    { icone: RefreshCw, titulo: "Rapidez", corpo: t("A rotina de tratamento deve ser curta. Enquanto ela roda, o programa interrompido está parado e outros avisos podem estar esperando.") },
  ]} /></> },
  { t: "Atividade: que evento é este?", corpo: <><h2>Interrupção, exceção ou chamada?</h2><Questoes itens={EVENTOS} opcoes={TIPOS} convite="Primeiro, anote suas respostas. Depois, defenda-as na equipe e cliquem juntos." /></> },
  { t: "Simulador: buffer", corpo: <><h2>Por que o vídeo carrega antes de tocar?</h2><p className="lead">Compare três tamanhos de buffer com a mesma internet instável.</p><BufferDeVideo /></> },
  { t: "Jeitos de usar um buffer", corpo: <><h2>Um, dois ou um círculo</h2><Explorar rotulo="Tipos de buffer" itens={[
    { botao: "Buffer simples", nota: <Nota titulo="Uma bandeja só" ex="Problema: o que chega enquanto a bandeja está sendo esvaziada não tem lugar."><p>Os dados se juntam até encher e são levados de uma vez. Melhor do que acordar o programa a cada caractere.</p></Nota> },
    { botao: "Buffer duplo", nota: <Nota titulo="Duas bandejas que se revezam" ex="Enquanto uma é esvaziada, a outra recebe."><p>Quem produz e quem consome deixam de esperar um pelo outro.</p></Nota> },
    { botao: "Buffer circular", nota: <Nota titulo="Uma esteira em círculo" ex="Um ponteiro marca onde entra o próximo dado. O outro marca o próximo a sair."><p>Quando chegam ao fim, os ponteiros voltam ao começo. Muito usado para dados que chegam da rede.</p></Nota> },
  ]} /><h3>Buffer não é cache</h3><table className="tab"><thead><tr><th scope="col" /><th scope="col">Para que serve</th><th scope="col">Se o conteúdo se perder</th></tr></thead><tbody><tr><th scope="row">Buffer</th><td>Esperar a hora de seguir caminho</td><td>Pode ser a única cópia</td></tr><tr><th scope="row">Cache</th><td>Reler mais rápido</td><td>O original está em outro lugar</td></tr></tbody></table></> },
  { t: "Simulador: spooling", corpo: <><h2>Três pessoas, uma impressora</h2><p className="lead">Imprima dos dois jeitos e compare o papel.</p><Impressora /></> },
  { t: "Simulador: reentrância", corpo: <><h2>Dois caixas, a mesma rotina de soma</h2><p className="lead">O caixa 1 soma 10 + 20. No meio da conta, o caixa 2 usa a mesma rotina.</p><Reentrancia /><p className="fr">Veja também o dia de sorte. Por que um defeito que só aparece às vezes é tão difícil de achar?</p></> },
  { t: "O ganho de compartilhar código", corpo: <><h2>Quarenta pessoas, um editor na memória</h2><p className="lead">O editor tem 150 KB de código e usa 50 KB de dados por pessoa.</p><MemoriaDoEditor /><Nota titulo="A condição" ex="É por isso que bibliotecas e editores podem ter uma só cópia na memória."><p>O código não pode mudar durante a execução, e cada pessoa precisa dos próprios dados. Isso é ser reentrante.</p></Nota></> },
  { t: "Mapa mental", corpo: <><h2>Monte o mapa de memória</h2><p className="lead">Antes de abrir cada ramo, diga em voz alta o que você lembra dele.</p><MapaMental centro="Várias tarefas em andamento" ramos={[
    { nome: "Concorrência", folhas: ["Revezar não é paralelismo", "Salvar e restaurar o contexto", "Uso da CPU = 1 − pⁿ"] },
    { nome: "Interrupção e exceção", folhas: ["Interrupção: vem do dispositivo", "Exceção: vem da instrução", "Vetor leva à rotina certa"] },
    { nome: "Buffer e spool", folhas: ["Buffer: ajusta velocidades", "Spool: fila em disco", "Cache é outra coisa: cópia"] },
    { nome: "Reentrância", folhas: ["Código que não muda", "Dados próprios por chamada", "Uma cópia para muitos"] },
  ]} /></> },
  { t: "Cartões de estudo", corpo: <><h2>Você consegue explicar?</h2><Cartoes cartoes={[
    ["Concorrência", "Várias tarefas em andamento no mesmo período, mesmo com um só núcleo."],
    ["Paralelismo", "Tarefas executando no mesmo instante, em núcleos diferentes."],
    ["Contexto", "O que é preciso guardar para um programa continuar de onde parou."],
    ["Interrupção", "Sinal de um dispositivo que faz a CPU parar e atender uma rotina."],
    ["Exceção", "Evento causado pela própria instrução, como dividir por zero."],
    ["Vetor de interrupções", "Tabela com o endereço da rotina de cada evento."],
    ["Buffer", "Área que guarda dados a caminho, para ajustar velocidades diferentes."],
    ["Spooling", "Guardar a saída no disco e enviá-la em fila a um dispositivo, como a impressora."],
    ["Reentrância", "Poder ser chamada de novo antes de terminar a chamada anterior."],
  ]} /></> },
  { t: "Verifique o que aprendeu", corpo: <><h2>Verifique o que aprendeu</h2><Questoes itens={QUIZ} convite="Quatro perguntas rápidas." /></> },
  { t: "Questões para entregar", corpo: <><h2>Questões para entregar</h2><p className="lead">Responda com suas palavras e mostre as contas.</p><Lista ordem className="disc" itens={["Com um único núcleo pode haver concorrência? E paralelismo? Use um exemplo do seu trabalho.", "Cada programa espera E/S em 80% do tempo. Qual é o uso da CPU com 1 e com 3 programas na memória?", "Descreva, em ordem, o que acontece desde que o disco termina a leitura até o programa voltar a executar.", "Uma escola tem 30 computadores e uma impressora. Que problemas aparecem sem spooling? O que acontece se o disco ficar cheio?"]} /></> },
  { t: "Resumo narrado", corpo: <><h2>A aula em seis cenas</h2><ResumoNarrado cenas={CENAS} /></> },
  { t: "Resumo", corpo: <><h2>O que levar desta aula</h2><Lista className="metas" itens={[<><b>Concorrência</b> é avançar no mesmo período. <b>Paralelismo</b> é executar no mesmo instante.</>, <>A <b>interrupção</b> vem de fora. A <b>exceção</b> vem da instrução. O <b>vetor</b> mostra quem atende.</>, <>O <b>buffer</b> ajusta velocidades. O <b>spool</b> organiza a fila de um dispositivo.</>, <>Código <b>reentrante</b> pode ser compartilhado, porque cada chamada tem seus dados.</>]} /><p className="lead"><b>Próxima aula:</b></p><Lista itens={["OC 348: Funções do Núcleo, Modo de Acesso, Rotinas do Sistema Operacional e System Calls.", "OC 349: Chamada a Rotinas do SO, Linguagem de Comandos, Ativação/Desativação do Sistema."]} /><h3>Para ler mais</h3><Lista className="refs" itens={["TANENBAUM, A. S.; BOS, H. Sistemas operacionais modernos. 4. ed. São Paulo: Pearson, 2016. Seções 1.2.3, 2.1.7, 5.1.5, 5.3.2, 5.3.3 e 5.3.4.", "SILBERSCHATZ, A.; GALVIN, P. B.; GAGNE, G. Fundamentos de sistemas operacionais. 9. ed. Rio de Janeiro: LTC, 2015. Seções 1.2.1, 1.4, 3.2.3, 8.5.4, 13.2.2 e 13.4."]} /></> },
];
