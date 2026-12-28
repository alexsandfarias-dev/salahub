import { useState } from "react";
import { Botoes } from "../componentes/pecas";

export function Acoplamento() {
  const [i, setI] = useState(0);
  const [caiu, setCaiu] = useState<boolean | null>(null);
  const texto = !i ? "Os processadores se comunicam pela memória, que é muito rápida. Exemplo: um notebook com vários núcleos."
    : caiu === null ? "Cada máquina tem sua memória e seu SO. Elas conversam por mensagens, pela rede. Exemplo: um grupo de servidores."
    : caiu ? "As outras continuam ligadas. Se o serviço foi preparado para isso, elas assumem o trabalho." : "A máquina 2 voltou para o grupo.";
  return (
    <>
      <Botoes rotulo="Tipo de acoplamento" opcoes={["Fortemente acoplado", "Fracamente acoplado"]} valor={i} aoMudar={(x) => { setI(x); setCaiu(null); }} />
      <div className="rede">
        {i ? (
          <>
            <div className="pcs">{[1, 2, 3].map((n) => <div key={n} className={`maq ${n === 2 && caiu ? "cai" : ""}`}><b>Máquina {n}</b><div className="chip">CPU</div><div className="chip mem">Memória</div></div>)}</div>
            <div className="chip net">Rede</div>
            <div><button className="bt" onClick={() => setCaiu(!caiu)}>{caiu ? "Ligar a máquina 2" : "Desligar a máquina 2"}</button></div>
          </>
        ) : (
          <div className="maq"><b>Uma máquina, um sistema operacional</b><div className="pcs">{[1, 2, 3].map((n) => <div className="chip" key={n}>Núcleo {n}</div>)}</div><div className="chip mem">Memória compartilhada por todos</div></div>
        )}
      </div>
      <p className="conta" aria-live="polite">{texto}</p>
    </>
  );
}
