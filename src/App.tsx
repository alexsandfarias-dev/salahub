import { useEffect, useState } from "react";
import { etapasDa } from "./aulas";
import { Cronograma } from "./componentes/Cronograma";
import { Inicio } from "./componentes/Inicio";
import { TelaAula } from "./componentes/TelaAula";
import { so } from "./dados/so";
import { ehAula } from "./tipos";

/** Endereços: #so é o cronograma, #so-2 é a Aula 2 e #so-2-5 é a etapa 5 da Aula 2. */
const useEndereco = () => {
  const [h, setH] = useState(() => location.hash.slice(1));
  useEffect(() => {
    const mudou = () => { setH(location.hash.slice(1)); scrollTo(0, 0); };
    addEventListener("hashchange", mudou);
    return () => removeEventListener("hashchange", mudou);
  }, []);
  return h;
};

export function App() {
  const h = useEndereco();
  const m = h.match(/^so-(\d+)(?:-(\d+))?$/);
  const aulas = so.aulas.filter(ehAula);
  const aula = m ? aulas[Number(m[1]) - 1] : undefined;
  const lista = !aula && (h === "so" || !!m);
  useEffect(() => { if (!aula) document.title = lista ? `${so.nome} | SalaHub` : "SalaHub"; }, [aula, lista]);

  return (
    <>
      <header>
        <a className="marca" href="#inicio"><img src={`${import.meta.env.BASE_URL}icone.svg`} alt="" width="40" height="40" /><span>Sala<b>Hub</b></span></a>
        <a className="lk" href="#so">{so.nome}</a>
      </header>
      <main>
        {aula ? <TelaAula disciplina={so.nome} aula={aula} proxima={aulas[aula.n]} etapas={etapasDa(aula)} etapa={Number(m![2] ?? 1) - 1} /> : lista ? <Cronograma /> : <Inicio />}
      </main>
      <footer><p>Prof. Alexsander Farias</p><p>SalaHub: aulas para acompanhar, testar e rever</p></footer>
    </>
  );
}
