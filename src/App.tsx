import { useEffect, useState } from "react";
import { etapasDa } from "./aulas";
import { contasLigadas } from "./conta";
import { so } from "./dados/so";
import { useEstado } from "./estado";
import { Aulas } from "./telas/Aulas";
import { Entrar, type ModoEntrar } from "./telas/Entrar";
import { Lateral } from "./telas/Lateral";
import { Perfil } from "./telas/Perfil";
import { Plano } from "./telas/Plano";
import { Privacidade } from "./telas/Privacidade";
import { TelaAula } from "./telas/TelaAula";
import { ehAula } from "./tipos";

const aulas = so.aulas.filter(ehAula);

/** Endereços: #so-2 é a Aula 2 e #so-2-5 é a etapa 5 da Aula 2. 
    #plano é o plano de ensino e o cronograma. #entrar, #cadastro, #senha, #perfil e #privacidade são da conta. Qualquer outro mostra a lista. */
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
  const h = useEndereco(), m = h.match(/^so-(\d+)(?:-(\d+))?$/);
  const aula = m ? aulas[Number(m[1]) - 1] : undefined;
  const { tema } = useEstado();
  const [gaveta, setGaveta] = useState(false);
  const [recolhida, setRecolhida] = useState(false);

  useEffect(() => {
    if (tema) document.documentElement.dataset.theme = tema === "escuro" ? "dark" : "light";
    else delete document.documentElement.dataset.theme;
  }, [tema]);
  const perfil = contasLigadas && h === "perfil";
  useEffect(() => { if (h === "" || h === "aulas") document.title = "SalaHub"; }, [h]);

  // No celular o menu é uma gaveta; no computador, ele recolhe.
  const menu = () => (matchMedia("(max-width: 900px)").matches ? setGaveta(true) : setRecolhida(!recolhida));

  if (contasLigadas && /^(entrar|cadastro|senha)$/.test(h)) return <Entrar modo={h as ModoEntrar} />;
  if (h === "privacidade") return <Privacidade />;
  return (
    <div className={`app ${recolhida ? "recolhida" : ""} ${gaveta ? "gaveta" : ""}`}>
      <Lateral aulas={aulas} atual={aula?.n} oc={aula && etapasDa(aula)[m![2] ? Number(m![2]) - 1 : 0]?.oc} perfil={perfil} plano={h === "plano"} aberta={gaveta} fechar={() => setGaveta(false)} />
      {gaveta && <button className="fundo" aria-label="Fechar o menu" onClick={() => setGaveta(false)} />}
      <div className="area">
        {aula
          ? <TelaAula key={aula.n} aula={aula} proxima={aulas[aula.n]} etapas={etapasDa(aula)} etapa={m![2] ? Number(m![2]) - 1 : 0} menu={menu} />
          : h === "plano" ? <Plano menu={menu} /> : perfil ? <Perfil aulas={aulas} menu={menu} /> : <Aulas aulas={aulas} menu={menu} />}
      </div>
    </div>
  );
}
