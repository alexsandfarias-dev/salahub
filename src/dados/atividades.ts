// Perguntas das atividades obrigatórias, sem respostas. O gabarito fica só no banco, na coleção "gabaritos", e a correção é feita pelas regras do banco.
export interface Pergunta { p: string; o: string[] }

export const ATIVIDADES: Record<number, Pergunta[]> = {
  1: [
    { p: "Você clica em “Salvar” no editor de texto. O que o sistema operacional faz?", o: ["Recebe o pedido do editor e cuida da gravação no disco", "Fecha o editor para poder gravar", "Cria mais espaço físico no disco", "Escreve o texto no lugar do usuário"] },
    { p: "Um programador grava dados em um arquivo sem saber em que setores do disco eles ficam. Que ideia é essa?", o: ["Proteção", "Multiprogramação", "Abstração", "Processamento em lote"] },
    { p: "Qual situação mostra a divisão de um recurso no espaço?", o: ["Um programa espera a sua fatia de tempo", "Três programas ocupam partes diferentes da memória", "Três programas se revezam na CPU", "Três pessoas usam a impressora, uma de cada vez"] },
    { p: "O que é o kernel?", o: ["O programa que edita textos e planilhas", "A parte do sistema que fica em execução o tempo todo", "O chip que guarda os dados sem energia", "A janela em que o usuário organiza os ícones"] },
    { p: "Um aplicativo com defeito tenta ler a memória de outro e é impedido. Que gerências aparecem aqui?", o: ["Dispositivos e processador", "Processador e arquivos", "Arquivos e dispositivos", "Memória e proteção"] },
    { p: "Em um hospital, decide-se que o programa da cirurgia passa na frente dos outros. Um temporizador permite trocar de programa. A decisão e o temporizador são, nesta ordem:", o: ["Duas políticas", "Dois mecanismos", "Mecanismo e política", "Política e mecanismo"] },
    { p: "Reunir trabalhos em lotes, nos anos 1950, resolveu qual problema?", o: ["A lentidão das redes de computadores", "O tamanho pequeno das telas", "O tempo perdido entre uma tarefa e outra", "A falta de uma interface gráfica"] },
    { p: "Que mudança marcou a terceira geração de computadores?", o: ["Vários programas na memória ao mesmo tempo", "As telas sensíveis ao toque", "A programação ligando fios em painéis", "O telefone com agenda digital"] },
    { p: "Por que o sistema de um celular cuida tanto do consumo de energia?", o: ["Porque o celular executa um só programa", "Porque o celular não gerencia memória", "Porque o aparelho trabalha longe da tomada", "Porque o celular não tem processador"] },
    { p: "Sem sistema operacional, dois programas enviam linhas à mesma impressora ao mesmo tempo. O que sai no papel?", o: ["Só o documento mais importante", "Os dois, cada um em sua folha", "Um documento inteiro depois do outro", "As linhas dos dois, misturadas"] },
  ],
  2: [
    { p: "Em um sistema multiprogramável, um programa espera o disco. O que acontece com a CPU?", o: ["Assume o trabalho do disco", "Encerra o programa que espera", "Fica parada até o disco terminar", "Passa a executar outro programa"] },
    { p: "No MS-DOS, era preciso fechar o editor para abrir a planilha. Que tipo de sistema é esse?", o: ["Fortemente acoplado", "Fracamente acoplado", "Multiprogramável", "Monoprogramável"] },
    { p: "O controle do airbag precisa responder dentro de um prazo, sempre. Que tipo de sistema atende a isso?", o: ["Tempo compartilhado", "Fracamente acoplado", "Tempo real", "Lote"] },
    { p: "A folha de pagamento é processada de madrugada, sem ninguém interagindo. Que tipo de processamento é esse?", o: ["Lote", "Tempo real", "Interativo", "Tempo compartilhado"] },
    { p: "Os oito núcleos de um notebook usam a mesma memória RAM. Como se chama essa organização?", o: ["Monoprogramável", "Fortemente acoplada", "Em lote", "Fracamente acoplada"] },
    { p: "Por que quatro processadores não deixam o computador quatro vezes mais rápido?", o: ["Porque parte do ganho se perde na coordenação entre eles", "Porque só um processador pode ficar ligado por vez", "Porque a memória para quando há mais de um processador", "Porque o sistema usa sempre o processador mais antigo"] },
    { p: "Qual é a ordem do ciclo de instrução?", o: ["Buscar, executar e decodificar", "Buscar, decodificar e executar", "Executar, buscar e decodificar", "Decodificar, buscar e executar"] },
    { p: "Qual lista vai da memória mais rápida para a mais lenta?", o: ["SSD, RAM, cache e registradores", "RAM, registradores, SSD e cache", "Registradores, cache, RAM e SSD", "Cache, SSD, registradores e RAM"] },
    { p: "A cache responde em 1 ns, e uma falta custa 101 ns no total. Com 90% de acertos, qual é o tempo médio de acesso?", o: ["91 ns", "11 ns", "51 ns", "102 ns"] },
    { p: "Faltou energia, e o texto que não tinha sido salvo sumiu. Por quê?", o: ["Estava no SSD, que perde os dados sem energia", "Estava no processador, que apaga o disco", "Estava na memória principal, que é volátil", "Estava no barramento, que guarda os arquivos"] },
  ],
  3: [
    { p: "Qual é o papel do driver?", o: ["Fornecer energia elétrica para o aparelho funcionar", "Traduzir os pedidos do sistema para um modelo de aparelho", "Guardar os arquivos criados pelo usuário", "Ligar a CPU à memória principal"] },
    { p: "Qual forma de entrada e saída ocupa menos a CPU ao copiar um arquivo grande?", o: ["Leitura repetida do registrador", "DMA", "Interrupção a cada palavra", "Espera ocupada"] },
    { p: "Com DMA, quando a CPU recebe a interrupção?", o: ["Antes de dar a ordem de leitura", "Só quando o computador desliga", "No fim da transferência do bloco", "A cada palavra transferida"] },
    { p: "Um SSD externo muito rápido copia devagar em uma porta USB antiga. Qual é a explicação?", o: ["O SSD perde capacidade fora do computador", "A CPU deixa de usar a memória principal", "O driver apaga uma parte dos dados", "A parte mais lenta do caminho limita a velocidade"] },
    { p: "Um pipeline ideal tem 4 estágios de 1 ciclo. Quantos ciclos levam 8 instruções?", o: ["11", "8", "32", "12"] },
    { p: "O que o pipelining melhora?", o: ["A quantidade de instruções terminadas por segundo", "A capacidade de armazenamento do disco", "O número de estágios de cada instrução", "A quantidade de memória livre no computador"] },
    { p: "O código compilou, mas o executável não foi gerado porque falta uma função. Que etapa acusou o erro?", o: ["Compilação", "Carga", "Ligação", "Depuração"] },
    { p: "Um programa em Python não abre em um computador sem Python instalado. O que falta?", o: ["O ligador, que junta os arquivos-objeto", "O depurador, que observa as variáveis", "O driver, que conversa com o aparelho", "O interpretador, que executa o código"] },
    { p: "Uma falha foi corrigida em uma biblioteca de ligação dinâmica. O que é preciso fazer?", o: ["Trocar a biblioteca, sem refazer os programas", "Substituir o carregador do sistema", "Compilar de novo todos os programas", "Copiar a biblioteca para dentro de cada programa"] },
    { p: "O programa roda sem erros, mas a média sai errada. Que ferramenta ajuda a achar o defeito?", o: ["Ligador", "Depurador", "Compilador", "Carregador"] },
  ],
};
