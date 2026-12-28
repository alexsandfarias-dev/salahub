import { useState } from "react";

const PROGRAMA = ["CARREGA 20", "SOMA 21", "GUARDA 22"];
interface Quadro { fase: number; pc: number; ir: string; ac: string | number; dados: [number, number][]; viva: number; texto: string }
const D0: [number, number][] = [[20, 7], [21, 5], [22, 0]], D1: [number, number][] = [[20, 7], [21, 5], [22, 12]];

const depois: [string | number, [number, number][], string][] = [
  [7, D0, "Copia o valor do endereço 20 para o acumulador."],
  [12, D0, "Soma o valor do endereço 21 ao acumulador."],
  [12, D1, "Grava o acumulador no endereço 22. Pronto: 7 + 5 = 12."],
];
const QUADROS: Quadro[] = [
  { fase: -1, pc: 0, ir: "nenhuma", ac: "vazio", dados: D0, viva: -1, texto: "O programa está na memória, pronto para começar." },
  ...PROGRAMA.flatMap((ir, i): Quadro[] => {
    const ac = i ? depois[i - 1][0] : "vazio", [novo, dados, texto] = depois[i];
    return [
      { fase: 0, pc: i, ir, ac, dados: D0, viva: i, texto: `A CPU busca na memória a instrução do endereço ${i}.` },
      { fase: 1, pc: i + 1, ir, ac, dados: D0, viva: i, texto: `A unidade de controle interpreta: ${ir}. O contador já aponta para a próxima.` },
      { fase: 2, pc: i + 1, ir, ac: novo, dados, viva: 20 + i, texto },
    ];
  }),
];

export function CicloDeInstrucao() {
  const [k, setK] = useState(0);
  const q = QUADROS[k], fim = k === QUADROS.length - 1;
  return (
    <>
      <div className="ciclo">{["1. Buscar", "2. Decodificar", "3. Executar"].map((x, i) => <div key={x} className={i === q.fase ? "viva" : ""}>{x}</div>)}</div>
      <div className="duo">
        <table className="ram"><thead><tr><th scope="col">Endereço</th><th scope="col">Memória</th></tr></thead>
          <tbody>{[...PROGRAMA.map((r, i): [number, string | number] => [i, r]), ...q.dados].map(([a, b]) => <tr key={a} className={a === q.viva ? "viva" : ""}><td>{a}</td><td>{b}</td></tr>)}</tbody></table>
        <div>
          <div className="regs"><div><span>Contador de programa</span><b>{q.pc}</b></div><div><span>Instrução atual</span><b>{q.ir}</b></div><div><span>Acumulador</span><b>{q.ac}</b></div></div>
          <p className="conta mt-3.5" aria-live="polite">{q.texto}</p>
          <button className="bt" onClick={() => setK(fim ? 0 : k + 1)}>{k === 0 ? "Começar" : fim ? "Recomeçar" : "Próximo passo"}</button>
        </div>
      </div>
    </>
  );
}
