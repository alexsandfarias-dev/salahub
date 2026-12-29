export const FASES = ["Código-fonte", "Compilador", "Ligador (linker)", "Carregador (loader)", "Execução"] as const;
export interface Defeito { nome: string; para: number; mensagem: string; explica: string }
/** "para" é a fase em que o problema aparece. */
export const DEFEITOS: Defeito[] = [
  { nome: "Tudo certo", para: -1, mensagem: "Média: 8", explica: "O programa passou por todas as fases e deu o resultado esperado." },
  { nome: "Faltou um ponto e vírgula", para: 1, mensagem: "main.c:7: error: expected ';'", explica: "O compilador lê o texto do programa e confere as regras da linguagem. Sem um código válido, não gera o arquivo-objeto." },
  { nome: "A função media não existe em nenhum arquivo", para: 2, mensagem: "undefined reference to 'media'", explica: "O compilador aceitou a chamada, porque viu a declaração. Quem procura o código da função é o ligador, e ele não encontrou." },
  { nome: "Falta uma biblioteca no computador do cliente", para: 3, mensagem: "error while loading shared libraries: libnotas.so", explica: "O executável está pronto, mas depende de uma biblioteca de ligação dinâmica. Ela é procurada na hora de carregar o programa." },
  { nome: "A conta divide por 2 em vez de 3", para: 4, mensagem: "Média: 12", explica: "O programa roda até o fim, mas o resultado está errado. Nenhuma ferramenta anterior reclama. É aqui que entra o depurador." },
];
/** Tempo ilustrativo: traduzir uma vez e executar rápido, ou traduzir a cada execução. */
export const tempoCompilado = (n: number) => 8 + n;
export const tempoInterpretado = (n: number) => 4 * n;
/** Tamanho em GB e velocidade em gigabits por segundo. */
export const segundos = (gb: number, gbps: number) => (gb * 8) / gbps;
