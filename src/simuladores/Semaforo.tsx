import { useEffect, useState } from "react";
import { Nota } from "../componentes/pecas";

export function Semaforo() {
  const [seg, setSeg] = useState(3);
  const [verde, setVerde] = useState(true);
  useEffect(() => { const t = setTimeout(() => setVerde(!verde), verde ? seg * 1000 : 2000); return () => clearTimeout(t); }, [verde, seg]);
  return (
    <div className="duo sem">
      <div className="faro" data-cor={verde ? "verde" : "vermelho"}><i /><i /></div>
      <div>
        <label htmlFor="verde">Tempo de verde: <output>{seg}</output> segundos</label>
        <input type="range" id="verde" min="1" max="6" value={seg} onChange={(e) => { setSeg(Number(e.target.value)); setVerde(true); }} />
        <p className="conta">{verde ? "Sinal verde: a fila anda." : "Sinal vermelho: a fila espera 2 segundos."}</p>
        <Nota titulo="No sistema operacional"><p><b>Política:</b> quanta memória cada aplicativo deve receber.</p><p><b>Mecanismo:</b> o procedimento que entrega ou retira essa memória.</p></Nota>
      </div>
    </div>
  );
}
