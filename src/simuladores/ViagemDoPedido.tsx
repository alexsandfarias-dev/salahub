import { usePassos } from "../componentes/pecas";

const CAMADAS = [["c1", "Aplicativo", "editor de texto"], ["c2", "Sistema operacional", "confere e organiza"], ["c3", "Driver", "traduz o pedido"], ["c4", "Disco", "guarda os dados"]];
const PASSOS: [number, string][] = [
  [0, "O editor pede: “grave este arquivo”."],
  [1, "O sistema operacional confere a permissão e escolhe onde gravar."],
  [2, "O driver traduz o pedido em comandos do disco."],
  [3, "O disco grava os dados."],
  [1, "O sistema operacional recebe a confirmação."],
  [0, "Pronto: o editor avisa que o arquivo foi salvo."],
];

export function ViagemDoPedido() {
  const { passo, estado, iniciar } = usePassos(PASSOS.length, 1900, 0);
  const pos = passo < 0 ? undefined : PASSOS[passo][0];
  return (
    <div className="duo">
      <div className="editor">
        <div className="jan"><i /><i /><i /><span>notas.txt</span></div>
        <p>Reunião na segunda, às 18h30.<br />Levar o notebook.</p>
        <button className="bt" disabled={estado === "rodando"} onClick={iniciar}>{estado === "fim" ? "Ver de novo" : "Salvar"}</button>
        <p className="conta" aria-live="polite">{passo < 0 ? "O arquivo ainda não foi salvo." : PASSOS[passo][1]}</p>
      </div>
      <div className={`pilha ${passo < 0 ? "" : "anda"}`} data-pos={pos}>
        {CAMADAS.map(([c, nome, papel], i) => <div key={c} className={`cam ${c} ${i === pos ? "viva" : ""}`}><b>{nome}</b><span>{papel}</span></div>)}
        <i className="bola" />
      </div>
    </div>
  );
}
