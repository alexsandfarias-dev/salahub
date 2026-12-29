/** Vários programas prontos o tempo todo, em rodízio. Devolve, a cada tempo, o programa de cada núcleo. */
export function rodizio(programas: number, unidades: number, nucleos: number): number[][] {
  const fila = Array.from({ length: programas }, (_, i) => ({ i, falta: unidades })), t: number[][] = [];
  while (fila.length) {
    const vez = fila.splice(0, nucleos);
    t.push(vez.map((x) => x.i));
    fila.push(...vez.map((x) => ({ ...x, falta: x.falta - 1 })).filter((x) => x.falta));
  }
  return t;
}
/** Uso da CPU com n programas na memória, cada um esperando E/S em uma fração p do tempo. */
export const usoDaCpu = (n: number, p: number) => 1 - p ** n;

// Rede irregular: quantos quadros cabem em cada tempo.
const REDE = [2, 2, 2, 0, 0, 0, 2, 2, 2, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2];
export interface TempoBuffer { chega: number; guardado: number; toca: boolean; travou: boolean }
/** O vídeo começa quando o buffer enche. Depois, consome um quadro por tempo. */
export function transmitir(capacidade: number, quadros = 16): TempoBuffer[] {
  const t: TempoBuffer[] = [];
  let guardado = 0, falta = quadros, tocados = 0, comecou = false;
  for (let i = 0; tocados < quadros; i++) {
    const chega = Math.min(REDE[i] ?? 2, capacidade - guardado, falta);
    guardado += chega; falta -= chega;
    comecou ||= guardado === capacidade || !falta;
    const toca = comecou && guardado > 0;
    t.push({ chega, guardado, toca, travou: comecou && !toca });
    if (toca) { guardado--; tocados++; }
  }
  return t;
}
/** Memória, em KB, para n usuários do mesmo editor: 150 de código e 50 de dados. */
export const memoriaEditor = (n: number, reentrante: boolean) => (reentrante ? 150 + 50 * n : 200 * n);
