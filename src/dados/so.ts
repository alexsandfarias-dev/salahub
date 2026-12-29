// Conteúdo público da disciplina, conforme o plano de ensino. Não coloque gabaritos aqui.
import type { Disciplina } from "../tipos";

export const so: Disciplina = {
 "nome": "Sistemas Operacionais",
 "semestre": "2027.1",
 "dia": "segundas-feiras",
 "ano": 2027,
 "referencias": [
  "SILBERSCHATZ, A.; GALVIN, P. B.; GAGNE, G. Fundamentos de sistemas operacionais. 9. ed. Rio de Janeiro: LTC, 2015.",
  "OLIVEIRA, R. S. de. Sistemas operacionais. 4. ed. Porto Alegre: Bookman, 2010.",
  "MACHADO, F. B.; MAIA, L. P. Arquitetura de sistemas operacionais. 4. ed. Rio de Janeiro: LTC.",
  "MAZIERO, C. A. Sistemas operacionais: conceitos e mecanismos. Curitiba: DINF/UFPR, 2019."
 ],
 "livro": "http://wiki.inf.ufpr.br/maziero/doku.php?id=socm:start",
 "aulas": [
  {
   "n": 1,
   "data": "15/02",
   "bloco": "Unidade I: Introdução aos Sistemas Operacionais e Conceitos de Hardware",
   "titulo": "OC 341",
   "oc": [
    {
     "num": 341,
     "titulo": "Conceitos iniciais, História e Função dos Sistemas Operacionais",
     "texto": "O sistema operacional (SO) é o software que fica entre o hardware e os aplicativos. Ele faz duas coisas: esconde os detalhes do hardware atrás de operações simples, como “abrir arquivo”, e reparte os recursos da máquina entre os programas. Cada geração resolveu um problema da anterior: o lote reduziu o tempo perdido entre tarefas, a multiprogramação ocupou a CPU durante a espera por E/S e o tempo compartilhado devolveu a interação ao usuário.",
     "topicos": [
      "Conceito e posição do SO entre hardware, aplicativos e usuário",
      "Abstração do hardware",
      "Gerência de recursos: processador, memória, arquivos, dispositivos e proteção",
      "Evolução: sem SO, lote, multiprogramação, tempo compartilhado, PCs, móveis e nuvem"
     ]
    }
   ],
   "objetivos": [
    "Explicar o que é um SO e por que ele é necessário",
    "Diferenciar abstração do hardware e gerência de recursos",
    "Relacionar a evolução dos SOs à evolução do hardware"
   ],
   "exemplos": [
    "Salvar um arquivo: o aplicativo pede e o SO cuida da gravação no disco.",
    "Ouvir música enquanto navega: o SO divide o processador entre os programas.",
    "Aplicativo pedindo acesso à câmera: o SO controla a permissão."
   ],
   "exercicios": [
    "Quais são os dois objetivos principais de um SO? Explique cada um com um exemplo.",
    "Por que a abstração de recursos é importante para quem desenvolve aplicativos?",
    "Compare as visões de máquina estendida e de gerenciador de recursos.",
    "Escolha uma geração e explique como o hardware da época mudou o SO."
   ],
   "leitura": "TANENBAUM e BOS, Sistemas operacionais modernos (2016), seções 1.1 e 1.2; SILBERSCHATZ, GALVIN e GAGNE, Fundamentos de sistemas operacionais (2015), seção 1.1."
  },
  {
   "n": 2,
   "data": "22/02",
   "bloco": "Unidade I: Introdução aos Sistemas Operacionais e Conceitos de Hardware",
   "titulo": "OC 342 e 343",
   "oc": [
    {
     "num": 342,
     "titulo": "Tipos de Sistemas Operacionais Monoprogramáveis, Multiprogramáveis e com Múltiplos Processadores",
     "texto": "Um sistema monoprogramável dedica a máquina a um único programa. O multiprogramável mantém vários na memória e troca de programa quando um deles espera. Com múltiplos processadores, há execução simultânea de verdade: nos fortemente acoplados, os processadores compartilham a memória; nos fracamente acoplados, cada máquina tem a sua e a comunicação é pela rede.",
     "topicos": [
      "Monoprogramáveis e multiprogramáveis",
      "Lote, tempo compartilhado e tempo real",
      "Múltiplos processadores: fortemente e fracamente acoplados"
     ]
    },
    {
     "num": 343,
     "titulo": "Conceitos de Hardware e Software, Memória Principal, Secundária e Cache",
     "texto": "As memórias formam uma hierarquia: quanto mais perto da CPU, mais rápida, menor e mais cara por byte. Registradores, cache e RAM são voláteis; SSD e HD guardam os dados sem energia. A cache funciona porque os programas tendem a reutilizar dados recentes e vizinhos, o que se chama localidade.",
     "topicos": [
      "Processador, memória e dispositivos",
      "Ciclo de instrução",
      "Hierarquia de memória",
      "Cache: acerto, falta e localidade"
     ]
    }
   ],
   "objetivos": [
    "Classificar SOs pela forma de usar o processador",
    "Distinguir sistemas forte e fracamente acoplados",
    "Explicar a hierarquia de memória e o papel da cache"
   ],
   "exemplos": [
    "MS-DOS: um programa por vez. Windows e Linux: vários.",
    "Notebook com vários núcleos: processadores fortemente acoplados.",
    "Reabrir um programa costuma ser mais rápido: parte dele ainda está na memória."
   ],
   "exercicios": [
    "Por que a multiprogramação melhora o uso da CPU?",
    "Um cluster de servidores é forte ou fracamente acoplado? Por quê?",
    "A cache responde em 2 ns e a falta custa 102 ns no total. Com 95% de acertos, qual é o tempo médio de acesso?",
    "Por que não fazer toda a memória do computador com a tecnologia da cache?"
   ],
   "leitura": "TANENBAUM e BOS, Sistemas operacionais modernos (2016), seções 1.3 e 1.4; SILBERSCHATZ, GALVIN e GAGNE, Fundamentos de sistemas operacionais (2015), seções 1.2.2, 1.3, 1.4 e 1.8."
  },
  {
   "n": 3,
   "data": "01/03",
   "bloco": "Unidade I: Introdução aos Sistemas Operacionais e Conceitos de Hardware",
   "titulo": "OC 344 e 345",
   "oc": [
    {
     "num": 344,
     "titulo": "Dispositivos de Entrada e Saída, Barramento, Pipelining",
     "texto": "Cada dispositivo tem um controlador, e o SO conversa com ele por meio de um driver. O barramento transporta dados, endereços e sinais de controle entre CPU, memória e dispositivos. O pipelining divide a execução da instrução em estágios: enquanto uma é executada, a seguinte já está sendo decodificada, como numa linha de montagem.",
     "topicos": [
      "Controladores e drivers",
      "Barramentos de dados, endereços e controle",
      "Estágios do pipeline e seus limites"
     ]
    },
    {
     "num": 345,
     "titulo": "Tradutor, Interpretador, Linker, Loader e Depurador",
     "texto": "O tradutor (compilador ou montador) converte o código-fonte em módulo-objeto. O linker une os módulos e as bibliotecas em um executável, e o loader o coloca na memória para rodar. O interpretador executa o código sem gerar um executável antes, e o depurador permite acompanhar a execução passo a passo.",
     "topicos": [
      "Compilador e montador",
      "Interpretador",
      "Linker: ligação estática e dinâmica",
      "Loader e depurador"
     ]
    }
   ],
   "objetivos": [
    "Explicar o papel de controlador, driver e barramento",
    "Calcular o ganho ideal de um pipeline",
    "Descrever o caminho do código-fonte até a execução"
   ],
   "exemplos": [
    "Impressora instalada que não imprime: muitas vezes falta o driver correto.",
    "Erro “undefined reference” em C: quem reclama é o linker.",
    "Programa que pede uma DLL ausente: falha na ligação dinâmica."
   ],
   "exercicios": [
    "Um pipeline ideal tem 5 estágios de 1 ciclo. Quantos ciclos levam 10 instruções, com e sem pipeline? Qual é o ganho?",
    "Por que o sistema operacional usa drivers em vez de conhecer todos os aparelhos?",
    "Em uma cópia de um arquivo grande, por que o DMA é melhor do que uma interrupção por palavra?",
    "Escreva a resposta que você daria ao cliente do início da aula."
   ],
   "leitura": "TANENBAUM e BOS, Sistemas operacionais modernos (2016), seções 1.3.1, 1.3.4, 1.3.5, 1.8.3 e 5.1; SILBERSCHATZ, GALVIN e GAGNE, Fundamentos de sistemas operacionais (2015), seções 1.2.3, 2.5, 2.8.1, 8.1 e 13.2."
  },
  {
   "n": 4,
   "data": "08/03",
   "bloco": "Unidade II: Concorrência e Estrutura dos Sistemas Operacionais",
   "titulo": "OC 346 e 347",
   "oc": [
    {
     "num": 346,
     "titulo": "Concorrência em Sistemas Monoprogramáveis e Multiprogramáveis",
     "texto": "Concorrência é ter várias tarefas em andamento no mesmo período, mesmo com um único processador. O SO alterna entre elas tão rápido que parecem simultâneas. Para isso, precisa salvar o estado de quem sai e restaurar o de quem entra.",
     "topicos": [
      "Concorrência e paralelismo",
      "Uso da CPU em mono e multiprogramação",
      "Salvar e restaurar o contexto"
     ]
    },
    {
     "num": 347,
     "titulo": "Interrupções, Exceções, Operações de Entrada/Saída, Buffering, Spooling e Reentrância",
     "texto": "A interrupção vem de fora do programa, geralmente de um dispositivo; a exceção é causada pela própria instrução, como uma divisão por zero. O buffer compensa a diferença de velocidade entre quem produz e quem consome. O spooling guarda trabalhos em disco e os libera em fila. Código reentrante pode ser compartilhado por vários usuários porque não modifica a si mesmo.",
     "topicos": [
      "Interrupções e exceções",
      "E/S programada, por interrupção e por DMA",
      "Buffering e spooling",
      "Reentrância"
     ]
    }
   ],
   "objetivos": [
    "Diferenciar concorrência de paralelismo",
    "Distinguir interrupção de exceção",
    "Explicar DMA, buffer, spool e reentrância"
   ],
   "exemplos": [
    "Digitar enquanto um vídeo toca: cada tecla gera uma interrupção.",
    "Vídeo carregado à frente da reprodução: buffer.",
    "Fila da impressora do laboratório: spooling."
   ],
   "exercicios": [
    "Com um único núcleo pode haver concorrência? E paralelismo? Use um exemplo do seu trabalho.",
    "Cada programa espera E/S em 80% do tempo. Qual é o uso da CPU com 1 e com 3 programas na memória?",
    "Descreva, em ordem, o que acontece desde que o disco termina a leitura até o programa voltar a executar.",
    "Uma escola tem 30 computadores e uma impressora. Que problemas aparecem sem spooling? O que acontece se o disco ficar cheio?"
   ],
   "leitura": "TANENBAUM e BOS, Sistemas operacionais modernos (2016), seções 1.2.3, 2.1.7, 5.1.5 e 5.3.2 a 5.3.4; SILBERSCHATZ, GALVIN e GAGNE, Fundamentos de sistemas operacionais (2015), seções 1.2.1, 1.4, 3.2.3, 8.5.4, 13.2.2 e 13.4."
  },
  {
   "n": 5,
   "data": "15/03",
   "bloco": "Unidade II: Concorrência e Estrutura dos Sistemas Operacionais",
   "titulo": "OC 348 e 349",
   "oc": [
    {
     "num": 348,
     "titulo": "Funções do Núcleo, Modo de Acesso, Rotinas do Sistema Operacional e System Calls",
     "texto": "O núcleo (kernel) é a parte do SO que roda em modo privilegiado e controla o hardware. Os aplicativos rodam em modo usuário e pedem serviços por chamadas de sistema (system calls). Na chamada, o processador muda para modo núcleo, executa a rotina e volta. Essa barreira impede que um programa comum mexa diretamente no hardware.",
     "topicos": [
      "Funções do núcleo",
      "Modo usuário e modo núcleo",
      "Mecanismo da chamada de sistema",
      "Exemplos: open, read, fork"
     ]
    },
    {
     "num": 349,
     "titulo": "Chamada a Rotinas do SO, Linguagem de Comandos, Ativação/Desativação do Sistema",
     "texto": "As rotinas do SO são os serviços do núcleo que os programas acionam por chamadas de sistema. O usuário pede esses serviços pela linguagem de comandos, digitada em um interpretador como o Bash ou o PowerShell. Na ativação (boot), o firmware testa o hardware e carrega o SO do disco para a memória. Na desativação, o SO encerra os programas e grava o que ainda está na memória antes de desligar.",
     "topicos": [
      "Chamada a rotinas e bibliotecas",
      "Linguagem de comandos: shell, redirecionamento, pipes e scripts",
      "Ativação do sistema: firmware, carregador e núcleo",
      "Desativação segura"
     ]
    }
   ],
   "objetivos": [
    "Explicar por que existem dois modos de execução",
    "Descrever as etapas de uma chamada de sistema",
    "Usar comandos básicos e montar um script simples"
   ],
   "exemplos": [
    "printf em C acaba usando a chamada write.",
    "ps aux | grep firefox: a saída de um comando vira entrada do outro.",
    "Script que copia a pasta de trabalhos com a data no nome."
   ],
   "exercicios": [
    "Por que um aplicativo não pode acessar o disco diretamente?",
    "Coloque em ordem: retorno ao modo usuário, execução da rotina, pedido do programa, mudança para modo núcleo.",
    "O shell faz parte do núcleo?",
    "Escreva um comando Linux que conte os arquivos .txt da pasta atual."
   ],
   "leitura": "MAZIERO, Sistemas Operacionais: Conceitos e Mecanismos (2019), seções 2.2 e 2.3."
  },
  {
   "n": 6,
   "data": "22/03",
   "bloco": "Unidade II: Concorrência e Estrutura dos Sistemas Operacionais",
   "titulo": "OC 350 e 351",
   "oc": [
    {
     "num": 350,
     "titulo": "Arquitetura do Núcleo Monolítica, de Camadas, Máquina Virtual e Microkernel",
     "texto": "No núcleo monolítico, os serviços rodam juntos em modo privilegiado: a comunicação é rápida, mas um defeito pode derrubar tudo. Em camadas, cada nível usa o inferior. No micronúcleo, só o essencial fica no núcleo e os demais serviços rodam em modo usuário, com mais isolamento e mais troca de mensagens. Máquinas virtuais permitem vários SOs sobre o mesmo hardware.",
     "topicos": [
      "Monolítica",
      "Em camadas",
      "Micronúcleo",
      "Híbrida e máquinas virtuais"
     ]
    },
    {
     "num": 351,
     "titulo": "Estrutura do Processo (Hardware e Software), Endereçamento e Bloco de Controle",
     "texto": "Processo é um programa em execução. Ele tem contexto de hardware (registradores), contexto de software (identificação, limites e privilégios) e espaço de endereçamento (código, dados, heap e pilha). O SO guarda essas informações no bloco de controle do processo, o PCB.",
     "topicos": [
      "Programa × processo",
      "Contexto de hardware e de software",
      "Espaço de endereçamento",
      "Bloco de controle (PCB)"
     ]
    }
   ],
   "objetivos": [
    "Comparar as arquiteturas de núcleo",
    "Diferenciar programa e processo",
    "Identificar o que o PCB guarda"
   ],
   "exemplos": [
    "Linux: núcleo monolítico com módulos carregáveis.",
    "Duas janelas do Bloco de Notas: um programa, dois processos.",
    "VirtualBox: outro SO rodando como máquina virtual."
   ],
   "exercicios": [
    "Cite uma vantagem e uma desvantagem do micronúcleo.",
    "Um programa salvo no disco é um processo?",
    "O que é salvo na troca de contexto?",
    "Em que região ficam as variáveis locais de uma função?"
   ],
   "leitura": "MAZIERO, Sistemas Operacionais: Conceitos e Mecanismos (2019), cap. 3 e seções 5.1 a 5.3."
  },
  {
   "n": 7,
   "data": "29/03",
   "bloco": "Unidade III: Processos e Threads",
   "titulo": "OC 352 e 353",
   "oc": [
    {
     "num": 352,
     "titulo": "Processos: Estados, Mudanças de Estado, Criação e Eliminação, CPU-bound e I/O-Bound",
     "texto": "Um processo em execução está usando a CPU. Pronto, ele só espera a sua vez. Em espera, aguarda um evento, como o fim de uma leitura, e depois volta para pronto. Na criação, o SO monta o bloco de controle e reserva recursos; na eliminação, libera tudo. O processo CPU-bound passa a maior parte do tempo calculando; o I/O-bound passa a maior parte esperando entrada e saída.",
     "topicos": [
      "Estados: criação, pronto, execução, espera e término",
      "Mudanças de estado e o que as provoca",
      "Criação e eliminação",
      "CPU-bound e I/O-bound"
     ]
    },
    {
     "num": 353,
     "titulo": "Processos: Foreground e Background, Formas de Criação",
     "texto": "O processo em foreground (primeiro plano) está ligado à interação com o usuário. Em background (segundo plano), ele roda sem ocupar o terminal. Um processo pode nascer de três formas: quando o usuário entra no sistema, quando digita um comando ou abre um programa, ou quando outro processo o cria por uma rotina do SO.",
     "topicos": [
      "Primeiro e segundo plano",
      "Controle no shell: &, jobs, fg e bg",
      "Criação no logon, por comando e por rotina do SO"
     ]
    }
   ],
   "objetivos": [
    "Desenhar o diagrama de estados e justificar cada transição",
    "Controlar processos em primeiro e segundo plano",
    "Revisar os conteúdos para a N1"
   ],
   "exemplos": [
    "Fila de banco: esperar a senha é estar pronto; voltar para buscar um documento é estar em espera.",
    "Antivírus verificando arquivos enquanto você digita: segundo plano.",
    "Servidor web: um serviço sem janela."
   ],
   "exercicios": [
    "Um processo lê um arquivo. Que estados percorre até voltar a executar?",
    "Por que não existe a transição de pronto para espera?",
    "O que acontece quando acaba a fatia de tempo?",
    "Como retomar em segundo plano uma tarefa suspensa com Ctrl+Z?"
   ],
   "leitura": "MAZIERO, Sistemas Operacionais: Conceitos e Mecanismos (2019), seções 4.4, 5.3 e 6.1."
  },
  {
   "data": "05/04",
   "bloco": "Avaliação",
   "titulo": "Avaliação Institucional N1",
   "prova": "Conforme o plano de ensino: Unidades I e II (OCs 341 a 350)."
  },
  {
   "n": 8,
   "data": "12/04",
   "bloco": "Unidade III: Processos e Threads",
   "titulo": "OC 354 e 355",
   "oc": [
    {
     "num": 354,
     "titulo": "Processos: Independentes e Subprocessos, Do Sistema Operacional, Sinais",
     "texto": "Um processo independente não tem vínculo com quem o criou. O subprocesso forma uma hierarquia com o pai e pode depender dele. No Unix, fork duplica o processo e exec troca o programa que ele executa. O próprio SO também usa processos para oferecer serviços, como impressão e rede. Sinais avisam um processo de um evento: SIGTERM pede o encerramento e pode ser tratado; SIGKILL encerra sem reação.",
     "topicos": [
      "Processos independentes e subprocessos",
      "fork, exec e wait",
      "Processos do sistema operacional",
      "Sinais: SIGINT, SIGTERM e SIGKILL"
     ]
    },
    {
     "num": 355,
     "titulo": "Thread: Mono e Multi, Programação Multithread, Modo usuário, Kernel, Híbrido, Scheduler Activations",
     "texto": "Thread é um fluxo de execução dentro do processo. No ambiente monothread há um só; no multithread, vários compartilham código, dados e arquivos, cada um com sua pilha e seus registradores. Threads em modo usuário são criadas por uma biblioteca, sem o núcleo saber: são leves, mas uma chamada bloqueante pode parar todas. Em modo kernel, o SO escalona cada uma. O modo híbrido combina os dois, e scheduler activations faz o núcleo avisar a biblioteca quando algo muda.",
     "topicos": [
      "Ambiente monothread e multithread",
      "Programação multithread: o que é compartilhado e o que é próprio",
      "Modo usuário, modo kernel e modo híbrido",
      "Scheduler activations"
     ]
    }
   ],
   "objetivos": [
    "Explicar a criação de processos com fork e exec",
    "Diferenciar SIGTERM e SIGKILL",
    "Comparar processos e threads"
   ],
   "exemplos": [
    "O shell cria um subprocesso para executar cada programa externo.",
    "“Finalizar tarefa” no Windows: encerramento forçado.",
    "Editor de texto: uma thread recebe a digitação e outra verifica a ortografia."
   ],
   "exercicios": [
    "Um programa executa fork() duas vezes seguidas. Quantos processos existem no fim?",
    "Por que tentar SIGTERM antes de SIGKILL?",
    "O que as threads de um processo compartilham?",
    "Quando usar processos em vez de threads?"
   ],
   "leitura": "MAZIERO, Sistemas Operacionais: Conceitos e Mecanismos (2019), seções 5.3 a 5.5."
  },
  {
   "n": 9,
   "data": "19/04",
   "bloco": "Unidade IV: Sincronização, Comunicação entre Processos e Gerência do Processador",
   "titulo": "OC 356 e 357",
   "oc": [
    {
     "num": 356,
     "titulo": "Aplicações Concorrentes, Especificação de Concorrência",
     "texto": "Uma aplicação concorrente tem partes que avançam ao mesmo tempo e cooperam entre si. A especificação de concorrência diz no código quais partes podem rodar juntas e onde esperar por elas: fork e join, ou blocos como parbegin e parend. O perigo está nos dados compartilhados: contador++ parece uma ação só, mas são três passos (ler, somar e gravar), e dois processos podem perder um incremento. Isso é uma condição de corrida.",
     "topicos": [
      "Aplicações concorrentes e cooperação",
      "Especificação: fork/join e parbegin/parend",
      "Condição de corrida",
      "Região crítica"
     ]
    },
    {
     "num": 357,
     "titulo": "Exclusão Mútua: Soluções de Hardware e Software; Sincronização Condicional",
     "texto": "Exclusão mútua garante que só um processo por vez entre na região crítica. No hardware, há a desabilitação de interrupções e instruções atômicas como test-and-set. No software, algoritmos como o de Peterson. Na sincronização condicional, o processo espera até que uma condição seja verdadeira: o consumidor, por exemplo, só retira se houver item no buffer.",
     "topicos": [
      "Requisitos da região crítica",
      "Soluções de hardware: interrupções e test-and-set",
      "Soluções de software: algoritmo de Peterson",
      "Sincronização condicional: produtor e consumidor"
     ]
    }
   ],
   "objetivos": [
    "Identificar condições de corrida em um código",
    "Delimitar a região crítica",
    "Aplicar uma trava para corrigir o problema"
   ],
   "exemplos": [
    "Dois caixas sacando da mesma conta no mesmo instante.",
    "Último assento do voo vendido duas vezes.",
    "Banheiro com tranca: um por vez, e quem sai libera."
   ],
   "exercicios": [
    "O saldo é R$ 100. Dois saques de R$ 30 leem o saldo antes de qualquer gravação. Qual pode ser o saldo final? E o correto?",
    "O que é região crítica?",
    "Qual é o problema da espera ocupada?",
    "Por que a região crítica deve ser curta?"
   ],
   "leitura": "MAZIERO, Sistemas Operacionais: Conceitos e Mecanismos (2019), cap. 10 e seção 12.1."
  },
  {
   "n": 10,
   "data": "26/04",
   "bloco": "Unidade IV: Sincronização, Comunicação entre Processos e Gerência do Processador",
   "titulo": "OC 358 e 359",
   "oc": [
    {
     "num": 358,
     "titulo": "Semáforos e Monitores: Exclusão e Sincronização; Troca de Mensagens. Deadlock: Prevenção, Detecção e Correção",
     "texto": "O semáforo é um contador com duas operações atômicas: down decrementa ou bloqueia, e up libera. O monitor é um recurso da linguagem que já garante exclusão mútua nas suas rotinas. Na troca de mensagens, os processos se sincronizam com send e receive, sem memória compartilhada. Deadlock é a espera circular em que ninguém avança. Ele exige quatro condições ao mesmo tempo: exclusão mútua, posse e espera, não preempção e espera circular.",
     "topicos": [
      "Semáforos e monitores",
      "Troca de mensagens: send e receive",
      "Deadlock: as quatro condições",
      "Prevenção, detecção e correção"
     ]
    },
    {
     "num": 359,
     "titulo": "Funções Básicas, Escalonamento: Critérios, Não Preemptivos e Preemptivos, FIFO e SJF",
     "texto": "A gerência do processador mantém a CPU ocupada e a reparte de forma equilibrada. O escalonador escolhe qual processo pronto executa. No não preemptivo, o processo só sai quando termina ou espera; no preemptivo, o SO pode interrompê-lo. O FIFO segue a ordem de chegada, mas um processo longo atrasa todos. O SJF atende primeiro o menor, o que minimiza a espera média quando todos chegam juntos, mas exige estimar a duração.",
     "topicos": [
      "Funções básicas do escalonador",
      "Critérios: uso da CPU, throughput, espera, retorno e resposta",
      "Não preemptivo e preemptivo",
      "FIFO e SJF"
     ]
    }
   ],
   "objetivos": [
    "Usar semáforos no problema produtor-consumidor",
    "Reconhecer as quatro condições do deadlock",
    "Calcular a espera média em FIFO e SJF"
   ],
   "exemplos": [
    "Estacionamento com 50 vagas: semáforo iniciado em 50.",
    "Cruzamento em que cada carro espera o outro sair: deadlock.",
    "Caixa rápido do supermercado: ideia parecida com a do SJF."
   ],
   "exercicios": [
    "P1, P2 e P3 chegam juntos, com 8, 4 e 2 ms. Qual é a espera média no FIFO?",
    "E no SJF?",
    "Impor uma ordem única para pedir recursos elimina qual condição do deadlock?",
    "Um semáforo começa em 3 e recebe 5 operações down, sem up. Quantos processos ficam bloqueados?"
   ],
   "leitura": "MAZIERO, Sistemas Operacionais: Conceitos e Mecanismos (2019), caps. 8, 11 e 13 e seções 6.1 a 6.4."
  },
  {
   "n": 11,
   "data": "03/05",
   "bloco": "Unidade IV: Sincronização, Comunicação entre Processos e Gerência do Processador",
   "titulo": "OC 360 e 361",
   "oc": [
    {
     "num": 360,
     "titulo": "Escalonamento: Cooperativo, Circular, Prioridades, Circular com Prioridades, Múltiplas Filas e com Realimentação. Política de Escalonamento de Tempo Compartilhado e Tempo Real",
     "texto": "No cooperativo, o próprio processo devolve a CPU. No circular, cada um recebe uma fatia de tempo (quantum) e volta ao fim da fila. Por prioridades, executa o mais importante, com risco de alguém nunca ser atendido, o que o envelhecimento (aging) corrige. Com múltiplas filas, cada tipo de processo tem a sua; com realimentação, ele muda de fila conforme se comporta. Sistemas de tempo compartilhado buscam boa resposta; os de tempo real precisam cumprir prazos.",
     "topicos": [
      "Cooperativo e circular: o papel do quantum",
      "Prioridades, circular com prioridades e aging",
      "Múltiplas filas, com e sem realimentação",
      "Políticas de tempo compartilhado e de tempo real"
     ]
    },
    {
     "num": 361,
     "titulo": "Funções Básicas, Alocação Contígua Simples, Técnica de Overlay",
     "texto": "A gerência de memória busca manter o maior número possível de processos na memória e proteger a área de cada um. Na alocação contígua simples, a memória é dividida entre o SO e um único programa, e o que ele não usa fica desperdiçado. Se o programa não cabe, o overlay o divide em módulos que ocupam a mesma área em momentos diferentes, tarefa que fica por conta do programador.",
     "topicos": [
      "Funções básicas da gerência de memória",
      "Alocação contígua simples e proteção do SO",
      "Overlay: área principal e área de sobreposição"
     ]
    }
   ],
   "objetivos": [
    "Montar o diagrama de Gantt do escalonamento circular",
    "Comparar prioridades, múltiplas filas e realimentação",
    "Explicar a alocação contígua simples e o overlay"
   ],
   "exemplos": [
    "Jogo de tabuleiro: um turno para cada jogador.",
    "Pronto-socorro: a gravidade define a ordem.",
    "Mesa pequena: você guarda um caderno para abrir outro, como no overlay."
   ],
   "exercicios": [
    "P1, P2 e P3 chegam juntos, com 5, 3 e 1 ms e quantum de 2 ms. Qual é a sequência de execução?",
    "Qual é a espera média nesse caso?",
    "P1 (4 ms, prioridade 3), P2 (3 ms, prioridade 1) e P3 (2 ms, prioridade 2), sendo 1 a maior. Qual é a espera média sem preempção?",
    "Há 48 KB livres. O programa tem uma parte principal de 20 KB e os módulos A (24 KB) e B (18 KB), que nunca rodam juntos. Ele cabe com overlay?"
   ],
   "leitura": "MAZIERO, Sistemas Operacionais: Conceitos e Mecanismos (2019), seções 6.3 a 6.5 e cap. 14."
  },
  {
   "n": 12,
   "data": "10/05",
   "bloco": "Unidade V: Gerência de Memória e Memória Virtual",
   "titulo": "OC 362 e 363",
   "oc": [
    {
     "num": 362,
     "titulo": "Alocação Particionada: Estática, Dinâmica e Estratégias de Alocação; Swapping",
     "texto": "Na partição estática, a memória é dividida em pedaços fixos, e sobra espaço dentro deles: fragmentação interna. Na dinâmica, cada processo recebe o tamanho exato, mas ficam buracos entre eles: fragmentação externa. Para escolher o buraco há best-fit (menor que serve), worst-fit (maior) e first-fit (primeiro que serve). No swapping, o SO leva um processo inteiro para o disco e o traz de volta depois.",
     "topicos": [
      "Partição estática e fragmentação interna",
      "Partição dinâmica e fragmentação externa",
      "Best-fit, worst-fit e first-fit",
      "Swapping: swap out e swap in"
     ]
    },
    {
     "num": 363,
     "titulo": "Espaço de Endereçamento Virtual e Mapeamento",
     "texto": "O programa usa endereços virtuais, que não são os endereços reais da RAM. O conjunto deles é o espaço de endereçamento virtual, que pode ser maior que a memória física. A cada acesso, a unidade de gerência de memória (MMU) consulta uma tabela e converte o endereço virtual em físico: é o mapeamento. O mapeamento é feito em blocos, para a tabela não ficar enorme.",
     "topicos": [
      "Endereço virtual e endereço real",
      "Espaço de endereçamento virtual",
      "MMU e tabela de mapeamento",
      "Por que mapear em blocos"
     ]
    }
   ],
   "objetivos": [
    "Diferenciar fragmentação interna e externa",
    "Aplicar as três estratégias de alocação",
    "Traduzir um endereço virtual em físico"
   ],
   "exemplos": [
    "Moto em vaga de caminhão: fragmentação interna.",
    "Três vagas livres separadas não servem para um ônibus: fragmentação externa.",
    "Número do quarto no hotel: a recepção sabe onde ele fica, como a tabela de mapeamento."
   ],
   "exercicios": [
    "Buracos livres, em ordem: 120, 300, 250 e 500 KB. Onde entra um processo de 200 KB em cada estratégia?",
    "Uma partição fixa de 64 KB recebe um processo de 50 KB. Quanto se perde e como se chama a perda?",
    "Um processo de 256 MB é trocado com um disco a 100 MB/s. Quanto tempo levam a saída e o retorno?",
    "Com blocos de 4096 bytes, em que bloco e deslocamento está o endereço virtual 8200? Se esse bloco está na posição 5 da RAM, qual é o endereço físico?"
   ],
   "leitura": "MAZIERO, Sistemas Operacionais: Conceitos e Mecanismos (2019), seções 15.2 a 15.4 e 16.2 e 16.3."
  },
  {
   "n": 13,
   "data": "17/05",
   "bloco": "Unidade V: Gerência de Memória e Memória Virtual",
   "titulo": "OC 364 e 365",
   "oc": [
    {
     "num": 364,
     "titulo": "Memória Virtual por Paginação: Políticas de Busca, Alocação de Páginas e Substituição de Páginas",
     "texto": "Na paginação, o espaço virtual é dividido em páginas e a RAM em molduras (frames) do mesmo tamanho. A política de busca decide quando trazer a página: por demanda, só quando é usada, ou antecipada. A de alocação define quantas molduras cada processo recebe, em número fixo ou variável. Sem moldura livre, a de substituição escolhe qual página sai, como em FIFO e LRU.",
     "topicos": [
      "Página, moldura, tabela de páginas e TLB",
      "Busca por demanda e antecipada",
      "Alocação fixa e variável",
      "Substituição: FIFO, LRU e relógio"
     ]
    },
    {
     "num": 365,
     "titulo": "Memória Virtual por Paginação: Memória Virtual por Segmentação e com Paginação, Swapping em Memória Virtual",
     "texto": "A segmentação divide o programa em partes com significado, como código, dados e pilha, de tamanhos diferentes. Cada segmento tem base e limite. Facilita proteção e compartilhamento, mas causa fragmentação externa. Na segmentação com paginação, cada segmento é dividido em páginas, o que elimina esse problema. Quando falta memória, o SO faz swapping de processos; se as trocas de página tomam mais tempo que a execução, ocorre o thrashing.",
     "topicos": [
      "Segmento: base, limite e proteção",
      "Segmentação × paginação",
      "Segmentação com paginação",
      "Swapping em memória virtual e thrashing"
     ]
    }
   ],
   "objetivos": [
    "Diferenciar as políticas de busca, alocação e substituição",
    "Simular FIFO e LRU",
    "Comparar paginação e segmentação"
   ],
   "exemplos": [
    "Livros na mesa (RAM) e na estante (disco): você busca só o que vai ler.",
    "“Segmentation fault” em C: acesso a memória não permitida.",
    "Computador travando com pouca RAM: possível thrashing."
   ],
   "exercicios": [
    "Referências 1, 2, 3, 1, 4 com 3 molduras vazias. Qual página sai no acesso à 4 em FIFO e em LRU?",
    "Qual é a diferença entre busca por demanda e antecipada?",
    "O segmento 1 tem base 3000 e limite 800. Qual é o endereço físico de (1, 500)? E de (1, 900)?",
    "Qual técnica sofre de fragmentação externa: paginação ou segmentação?"
   ],
   "leitura": "MAZIERO, Sistemas Operacionais: Conceitos e Mecanismos (2019), seções 15.5 a 15.7 e cap. 17."
  },
  {
   "n": 14,
   "data": "24/05",
   "bloco": "Unidade VI: Sistema de Arquivos e Gerência de Dispositivos",
   "titulo": "OC 366 e 367",
   "oc": [
    {
     "num": 366,
     "titulo": "Arquivos: Organização, Métodos de Acesso, Operações de Entrada/Saída e Atributos",
     "texto": "Arquivo é um conjunto de dados com nome. A organização diz como os dados estão dispostos por dentro, como uma sequência de bytes ou registros. O acesso pode ser sequencial, um dado após o outro, direto, indo ao ponto desejado, ou indexado, por uma chave. As operações passam por rotinas do SO, como abrir, ler, gravar e fechar. Os atributos guardam informações como tamanho, dono, datas e proteção.",
     "topicos": [
      "Organização de arquivos",
      "Acesso sequencial, direto e indexado",
      "Operações: criar, abrir, ler, gravar e fechar",
      "Atributos"
     ]
    },
    {
     "num": 367,
     "titulo": "Diretórios, Gerência de: Espaço Livre em Disco",
     "texto": "O diretório organiza os arquivos, em geral em árvore. O caminho absoluto parte da raiz; o relativo, da pasta atual. Para gravar, o SO precisa saber quais blocos do disco estão livres. Ele pode usar um mapa de bits, com um bit por bloco, uma lista encadeada de blocos livres ou uma tabela com o início e a quantidade de blocos livres seguidos.",
     "topicos": [
      "Estrutura de diretórios em árvore",
      "Caminho absoluto e relativo",
      "Mapa de bits",
      "Lista encadeada e tabela de blocos livres"
     ]
    }
   ],
   "objetivos": [
    "Comparar os métodos de acesso",
    "Navegar com caminhos absolutos e relativos",
    "Explicar como o SO controla o espaço livre"
   ],
   "exemplos": [
    "Fita cassete × faixa do Spotify: acesso sequencial × direto.",
    "../notas/n1.txt: caminho relativo.",
    "Mapa de assentos do cinema: livre ou ocupado, como um mapa de bits."
   ],
   "exercicios": [
    "Que método de acesso serve melhor a um banco de dados?",
    "Você está em /home/ana/fotos. Escreva o caminho relativo para /home/ana/docs/tcc.pdf.",
    "Um disco tem 1.000.000 de blocos. Quantos bytes ocupa o mapa de bits?",
    "Cite três atributos de um arquivo."
   ],
   "leitura": "MAZIERO, Sistemas Operacionais: Conceitos e Mecanismos (2019), caps. 22, 23 e 25 e seção 24.6."
  },
  {
   "n": 15,
   "data": "31/05",
   "bloco": "Unidade VI: Sistema de Arquivos e Gerência de Dispositivos",
   "titulo": "OC 368 e 369",
   "oc": [
    {
     "num": 368,
     "titulo": "Gerência de Alocação de Espaço em Disco: Alocação Contígua, Alocação Encadeada e Alocação Indexada",
     "texto": "O disco é dividido em blocos. Na alocação contígua, os blocos do arquivo ficam em sequência: leitura rápida, mas difícil de crescer. Na encadeada, cada bloco aponta para o próximo: cresce fácil, mas o acesso direto é ruim. Na indexada, um bloco de índice lista os demais, ideia usada pelos i-nodes.",
     "topicos": [
      "Blocos e fragmentação",
      "Alocação contígua, encadeada e indexada",
      "FAT e i-nodes",
      "Controle do espaço livre"
     ]
    },
    {
     "num": 369,
     "titulo": "Proteção de Acesso: Senha, Grupos de Usuário e Lista de Controle de Acesso",
     "texto": "A proteção define quem pode fazer o quê com cada arquivo. No Unix, há permissões de leitura (r), escrita (w) e execução (x) para dono, grupo e outros. Listas de controle de acesso (ACLs) permitem regras por usuário. Vale o princípio do menor privilégio: dar só o acesso necessário.",
     "topicos": [
      "Senha, grupos e ACL",
      "Permissões rwx e notação octal",
      "Menor privilégio"
     ]
    }
   ],
   "objetivos": [
    "Comparar os métodos de alocação",
    "Calcular blocos ocupados e desperdício",
    "Ler e definir permissões no Linux"
   ],
   "exemplos": [
    "Pendrive em FAT32: alocação encadeada com tabela.",
    "Pasta de notas que só o professor altera e a turma lê.",
    "Aplicativo de lanterna pedindo os contatos: fere o menor privilégio."
   ],
   "exercicios": [
    "Um arquivo de 10 KB em disco com blocos de 4 KB ocupa quantos blocos? Quanto sobra?",
    "O que significa chmod 640?",
    "Por que o acesso direto é ruim na alocação encadeada?",
    "Escreva a notação octal de rwxr-xr-x."
   ],
   "leitura": "MAZIERO, Sistemas Operacionais: Conceitos e Mecanismos (2019), seção 24.5, cap. 28 e seção 29.3."
  },
  {
   "n": 16,
   "data": "07/06",
   "bloco": "Unidade VI: Sistema de Arquivos e Gerência de Dispositivos",
   "titulo": "OC 370 e 371",
   "oc": [
    {
     "num": 370,
     "titulo": "Subsistema, Controlador e Dispositivos de Entrada e Saída; Device Driver",
     "texto": "O subsistema de E/S oferece às aplicações operações comuns, sem depender do aparelho. O device driver traduz essas operações para um modelo específico. O controlador é o hardware que comanda o dispositivo e pode transferir dados direto para a memória, por DMA. Dispositivos de bloco, como discos, transferem blocos endereçáveis; os de caractere, como o teclado, transferem um fluxo.",
     "topicos": [
      "Subsistema de E/S",
      "Device driver",
      "Controlador e DMA",
      "Dispositivos de bloco e de caractere"
     ]
    },
    {
     "num": 371,
     "titulo": "Discos Magnéticos: Desempenho, Redundância e Proteção de Dados",
     "texto": "No HD, o tempo de acesso soma busca (mover o braço), latência rotacional e transferência. O SSD não tem partes móveis. RAID combina discos: o 0 distribui dados e não tolera falha; o 1 espelha; o 5 usa paridade e tolera a perda de um disco; o 6, de dois. RAID não substitui cópia de segurança.",
     "topicos": [
      "Busca, latência e transferência",
      "Escalonamento de disco: FCFS, SSTF e SCAN",
      "HD × SSD",
      "RAID 0, 1, 5, 6 e 10"
     ]
    }
   ],
   "objetivos": [
    "Descrever as camadas de E/S",
    "Comparar algoritmos de escalonamento de disco",
    "Escolher um nível de RAID para cada caso"
   ],
   "exemplos": [
    "Trocar de teclado sem mudar o editor de texto: independência de dispositivo.",
    "Elevador: atende os andares no sentido em que vai, como o SCAN.",
    "Servidor que continua no ar após a falha de um disco: RAID com redundância."
   ],
   "exercicios": [
    "Com 4 discos de 2 TB, qual é a capacidade útil em RAID 0, 5, 6 e 10?",
    "Cabeça no cilindro 50; pedidos 95, 20, 60 e 45. Quantos cilindros percorre em FCFS?",
    "E em SSTF?",
    "Por que RAID não substitui o backup?"
   ],
   "leitura": "MAZIERO, Sistemas Operacionais: Conceitos e Mecanismos (2019), caps. 19 a 21."
  },
  {
   "data": "14/06",
   "bloco": "Avaliação",
   "titulo": "Avaliação Institucional N2",
   "prova": "Conforme o plano de ensino: Unidades V e VI (OCs 361 a 371)."
  }
 ]
};
