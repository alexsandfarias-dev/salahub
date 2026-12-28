// Cache com blocos de endereços vizinhos. Quando enche, sai o bloco usado há mais tempo (LRU).
export interface Acesso { endereco: number; bloco: number; acerto: boolean; /** Blocos em cada posição depois do acesso. */ posicoes: number[] }

export function acessar(enderecos: number[], lugares = 4, porBloco = 4): Acesso[] {
  let posicoes: number[] = [], uso: number[] = [];
  return enderecos.map((endereco) => {
    const bloco = Math.floor(endereco / porBloco), acerto = uso.includes(bloco);
    if (acerto) uso = uso.filter((b) => b !== bloco);
    else if (posicoes.length < lugares) posicoes = [...posicoes, bloco];
    else { const sai = uso.shift()!; posicoes = posicoes.map((b) => (b === sai ? bloco : b)); }
    uso = [...uso, bloco];
    return { endereco, bloco, acerto, posicoes };
  });
}

/** Tempo médio, em ns, com a taxa de acerto em porcentagem. */
export const tempoMedio = (taxa: number, acerto: number, falta: number) => (taxa * acerto + (100 - taxa) * falta) / 100;
