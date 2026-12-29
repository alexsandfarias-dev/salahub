import { useEffect, useRef, useState } from "react";
import { etapasDa } from "./aulas";
import { contasLigadas, useAbertas, useSessao } from "./conta";
import { so } from "./dados/so";
import { useEstado } from "./estado";
import { Aulas } from "./telas/Aulas";
import { Bloqueada } from "./telas/Bloqueada";
import { Entrar, type ModoEntrar } from "./telas/Entrar";
import { Espera } from "./telas/Espera";
import { Lateral } from "./telas/Lateral";
import { Abertura } from "./telas/Moldura";
import { Painel } from "./telas/Painel";
import { Perfil } from "./telas/Perfil";
import { Plano } from "./telas/Plano";
import { Privacidade } from "./telas/Privacidade";
import { TelaAula } from "./telas/TelaAula";
import { ehAula } from "./tipos";

const aulas = so.aulas.filter(ehAula), PORTA = /^(entrar|cadastro|senha)$/;

/** Endereços: #so-2 é a Aula 2 e #so-2-5 é a etapa 5 da Aula 2. 
    #plano é o plano de ensino e o cronograma. #painel controla os acessos, só para o administrador. #entrar, #cadastro, #senha, #perfil e #privacidade são da conta. Qualquer outro mostra a lista. */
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
  const { tema } = useEstado(), { fase, papel } = useSessao(), abre = useAbertas();
  const [gaveta, setGaveta] = useState(false);
  const [recolhida, setRecolhida] = useState(false);

  useEffect(() => {
    if (tema) document.documentElement.dataset.theme = tema === "escuro" ? "dark" : "light";
    else delete document.documentElement.dataset.theme;
  }, [tema]);
  const perfil = contasLigadas && h === "perfil";
  useEffect(() => { if (h === "" || h === "aulas") document.title = "SalaHub"; }, [h]);

  // O login é obrigatório. Quem abriu o link de uma aula volta para ela depois de entrar.
  const destino = useRef("aulas");
  useEffect(() => {
    if (PORTA.test(h)) { if (fase === "dentro") location.replace(`#${destino.current}`); }
    else if (h && h !== "privacidade") destino.current = h;
  }, [h, fase]);

  // No celular o menu é uma gaveta; no computador, ele recolhe.
  const menu = () => (matchMedia("(max-width: 900px)").matches ? setGaveta(true) : setRecolhida(!recolhida));

  if (h === "privacidade") return <Privacidade />;
  if (contasLigadas && fase === "carregando") return <Abertura />;
  if (contasLigadas && (fase === "confirmar" || fase === "barrado")) return <Espera />;
  if (contasLigadas && fase !== "dentro") return <Entrar modo={PORTA.test(h) ? (h as ModoEntrar) : "entrar"} />;
  return (
    <div className={`app ${recolhida ? "recolhida" : ""} ${gaveta ? "gaveta" : ""}`}>
      <Lateral aulas={aulas} atual={aula?.n} oc={aula && etapasDa(aula)[m![2] ? Number(m![2]) - 1 : 0]?.oc} perfil={perfil} plano={h === "plano"} painel={h === "painel"} aberta={gaveta} fechar={() => setGaveta(false)} />
      {gaveta && <button className="fundo" aria-label="Fechar o menu" onClick={() => setGaveta(false)} />}
      <div className="area">
        {aula && !abre(aula.n)
          ? <Bloqueada aula={aula} aulas={aulas} menu={menu} />
          : aula
          ? <TelaAula key={aula.n} aula={aula} proxima={aulas[aula.n]} etapas={etapasDa(aula)} etapa={m![2] ? Number(m![2]) - 1 : 0} menu={menu} />
          : h === "painel" && papel === "administrador" ? <Painel menu={menu} /> : h === "plano" ? <Plano menu={menu} /> : perfil ? <Perfil aulas={aulas} menu={menu} /> : <Aulas aulas={aulas} menu={menu} />}
      </div>
    </div>
  );
}
