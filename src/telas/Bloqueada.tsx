import { ArrowRight, Lock, Menu } from "lucide-react";
import { useEffect } from "react";
import { MINIMA, mostrar, pendente } from "../atividade";
import { useSessao } from "../conta";
import type { Aula } from "../tipos";

/** Aparece quando alguém tenta abrir uma aula sem ter concluído as anteriores. */
export function Bloqueada({ aula, aulas, menu }: { aula: Aula; aulas: Aula[]; menu: () => void }) {
  const { notas, ate } = useSessao(), falta = aulas[pendente(aula.n, notas ?? {}, ate) - 1]!;
  useEffect(() => { document.title = `Aula ${aula.n} bloqueada | SalaHub`; }, [aula.n]);
  return (
    <main className="pag">
      <div className="pag-topo"><button className="ic" aria-label="Menu" onClick={menu}><Menu size={21} /></button></div>
      <div className="resultado"><Lock size={52} strokeWidth={1.5} aria-hidden="true" /><h1>A Aula {aula.n} ainda está fechada</h1>
        {notas ? <><p className="lead">Conclua a Aula {falta.n} e tire {mostrar(MINIMA)} ou mais na atividade dela. As aulas abrem uma de cada vez, na ordem.</p><a className="bt" href={`#so-${falta.n}`}>Ir para a Aula {falta.n}<ArrowRight size={19} aria-hidden="true" /></a></> : <p className="lead">Verificando suas notas.</p>}
      </div>
    </main>
  );
}
