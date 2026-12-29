import { useState } from "react";

interface Q { quem: string; pc: number; pilha: string; modo: string; vetor?: boolean; texto: string }
const Q: Q[] = [
  { quem: "Editor", pc: 104, pilha: "vazia", modo: "usuário", texto: "O editor está em execução. O disco trabalha em outra coisa, por conta própria." },
  { quem: "Editor", pc: 104, pilha: "vazia", modo: "usuário", texto: "O disco terminou e envia um sinal. A CPU completa a instrução 104 antes de atender." },
  { quem: "Hardware", pc: 105, pilha: "105 e situação do editor", modo: "núcleo", texto: "O hardware guarda onde o editor parou e passa para o modo núcleo." },
  { quem: "Hardware", pc: 9000, pilha: "105 e situação do editor", modo: "núcleo", vetor: true, texto: "O número do disco, 46, aponta para uma linha do vetor. Lá está o endereço da rotina certa: 9000." },
  { quem: "Rotina do disco", pc: 9001, pilha: "105 e situação do editor", modo: "núcleo", texto: "A rotina de tratamento salva os registradores que vai usar e atende o disco." },
  { quem: "Editor", pc: 105, pilha: "vazia", modo: "usuário", texto: "Tudo é restaurado. O editor segue da instrução 105, sem perceber que parou." },
];
const VETOR: [number, string, number][] = [[0, "Divisão por zero", 8000], [14, "Falta de página", 8400], [33, "Teclado", 8800], [46, "Disco", 9000]];

export function PassoDaInterrupcao() {
  const [k, setK] = useState(0), q = Q[k], fim = k === Q.length - 1;
  return (
    <div className="duo topo-al">
      <div>
        <div className="regs"><div><span>Quem está na CPU</span><b>{q.quem}</b></div><div><span>Contador de programa</span><b>{q.pc}</b></div><div><span>Modo</span><b>{q.modo}</b></div><div><span>Pilha</span><b>{q.pilha}</b></div></div>
      </div>
      <div>
        <table className="ram"><caption className="sr">Vetor de interrupções</caption><thead><tr><th scope="col">Nº</th><th scope="col">Evento</th><th scope="col">Rotina</th></tr></thead><tbody>{VETOR.map(([n, e, r]) => <tr key={n} className={q.vetor && n === 46 ? "viva" : ""}><td>{n}</td><td>{e}</td><td>{r}</td></tr>)}</tbody></table>
        <p className="conta mt-3.5" aria-live="polite">{k + 1}. {q.texto}</p>
        <button className="bt" onClick={() => setK(fim ? 0 : k + 1)}>{fim ? "Recomeçar" : "Próximo passo"}</button>
      </div>
    </div>
  );
}
