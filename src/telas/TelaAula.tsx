import { ArrowLeft, ArrowRight, ChevronUp, FlaskConical, Lock, Maximize, Menu, Minimize, NotebookPen, PencilLine, Star, X } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import { useAbertas, useSessao } from "../conta";
import { acoes, useEstado } from "../estado";
import { unidadeDo } from "../dados/unidades";
import type { Aula, Etapa } from "../tipos";
import { useAjuste } from "./ajuste";
import { Cronometro } from "./Cronometro";

interface Props { aula: Aula; proxima?: Aula; etapas: Etapa[]; etapa: number; menu: () => void }
const icone = (t: string) => (t.startsWith("Simulador") ? <FlaskConical size={17} aria-label="Simulador" /> : /^(Atividade|Verifique|Questões|Exercícios)/.test(t) ? <PencilLine size={17} aria-label="Atividade" /> : null);

export function TelaAula({ aula, proxima, etapas, etapa, menu }: Props) {
  const e = useEstado(), { usuario } = useSessao(), abre = useAbertas();
  const total = etapas.length, k = Math.min(total - 1, Math.max(0, etapa)), ultima = k === total - 1;
  const url = (i: number) => `#so-${aula.n}-${i + 1}`;
  const antes = k ? url(k - 1) : undefined, segue = abre(aula.n + 1);
  const depois = ultima ? (!segue ? undefined : proxima ? `#so-${proxima.n}` : "#aulas") : url(k + 1);
  const [foco, setFoco] = useState(false), [indice, setIndice] = useState(false), [notas, setNotas] = useState(false);
  const pe = useRef<HTMLDivElement>(null), lista = useRef<HTMLDivElement>(null), palco = useRef<HTMLElement>(null);
  useAjuste(palco, `${aula.n}-${k}-${foco}`);
  const fav = !!e.favoritas[aula.n], vistas = e.vistas[aula.n] ?? [];

  useEffect(() => { document.title = `Aula ${aula.n}: ${etapas[k].t} | SalaHub`; acoes.visitar(aula.n, k, !ultima || segue); setIndice(false); }, [aula, etapas, k, ultima, segue]);

  // Setas do teclado e passador de slides.
  useEffect(() => {
    const tecla = (x: KeyboardEvent) => {
      if (x.ctrlKey || x.altKey || x.metaKey || /INPUT|SELECT|TEXTAREA/.test((x.target as HTMLElement).tagName)) return;
      const ir = ["ArrowRight", "PageDown"].includes(x.key) ? depois : ["ArrowLeft", "PageUp"].includes(x.key) ? antes : undefined;
      if (ir) { x.preventDefault(); location.hash = ir; } else if (x.key === "Escape") { if (indice) setIndice(false); else if (notas) setNotas(false); else setFoco(false); }
    };
    addEventListener("keydown", tecla);
    return () => removeEventListener("keydown", tecla);
  }, [antes, depois, indice, notas]);
  useEffect(() => {
    if (!indice) return;
    lista.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "center" });
    const fora = (x: MouseEvent) => { if (!pe.current?.contains(x.target as Node)) setIndice(false); };
    addEventListener("mousedown", fora);
    return () => removeEventListener("mousedown", fora);
  }, [indice]);

  // Apresentar: texto maior, sem menus e em tela cheia quando o navegador permite.
  useEffect(() => { document.body.classList.toggle("foco", foco); return () => document.body.classList.remove("foco"); }, [foco]);
  useEffect(() => {
    const saiu = () => { if (!document.fullscreenElement) setFoco(false); };
    document.addEventListener("fullscreenchange", saiu);
    return () => document.removeEventListener("fullscreenchange", saiu);
  }, []);
  const apresentar = () => {
    if (!foco) document.documentElement.requestFullscreen?.().catch(() => {});
    else if (document.fullscreenElement) document.exitFullscreen();
    setFoco(!foco);
  };

  return (
    <>
      <div className="topo">
        <button className="ic menu" aria-label="Menu" onClick={menu}><Menu size={21} /></button>
        <p className="trilha"><a href="#aulas">Aulas</a><span>/</span><b>Aula {aula.n}{etapas[k].oc ? `, ${etapas[k].parte}` : `: ${aula.titulo}`}</b></p>
        <div className="acoes">
          <button className="ac so-ic" aria-pressed={fav} aria-label={fav ? "Tirar das favoritas" : "Favoritar"} title={fav ? "Tirar das favoritas" : "Favoritar"} onClick={() => acoes.favoritar(aula.n)}><Star size={19} /></button>
          <button className="ac" aria-expanded={notas} aria-label="Anotações" title="Anotações" onClick={() => setNotas(!notas)}><NotebookPen size={19} aria-hidden="true" /><span className="txt">Anotações</span></button>
          <Cronometro />
          <button className="ac pri" aria-label={foco ? "Sair" : "Apresentar"} onClick={apresentar}>{foco ? <Minimize size={19} aria-hidden="true" /> : <Maximize size={19} aria-hidden="true" />}<span className="txt">{foco ? "Sair" : "Apresentar"}</span></button>
        </div>
      </div>

      <div className={`meio ${notas ? "com-notas" : ""}`}>
        <main className="palco" ref={palco} tabIndex={-1}><section className="etapa" key={k}>{k === 0 && <div className="ident"><p>{aula.bloco}</p>{aula.oc.map((o) => <p key={o.num}><b>Objeto de Conhecimento {o.num}:</b> {o.titulo}{unidadeDo(o.num) !== aula.bloco && ` (${unidadeDo(o.num).split(":")[0]})`}</p>)}</div>}{etapas[k].corpo}</section></main>
        {notas && (
          <aside className="notas" aria-label="Anotações">
            <div><h2>Anotações</h2><button className="ic" aria-label="Fechar as anotações" onClick={() => setNotas(false)}><X size={20} /></button></div>
            <textarea id="nota" aria-label={`Anotações da Aula ${aula.n}`} autoFocus maxLength={10000} disabled={!e.carregado} placeholder={e.carregado ? "Escreva aqui. É salvo sozinho." : "Carregando suas anotações"} value={e.notas[aula.n] ?? ""} onChange={(x) => acoes.anotar(aula.n, x.target.value)} />
            <p role="status">{!usuario ? "Ficam só neste navegador." : !e.carregado ? "Aguardando a conexão com a sua conta." : e.salvamento === "salvo" ? "Salvo na sua conta." : e.salvamento === "salvando" ? "Salvando" : "Ainda não foi salvo. Verifique a internet e não feche esta página."}</p>
          </aside>
        )}
      </div>

      <div className="pe" ref={pe}>
        {indice && <div className="indice" ref={lista} role="group" aria-label="Etapas da aula">{etapas.map((x, i) => <Fragment key={i}>{x.parte && x.parte !== etapas[i - 1]?.parte && <h4>{x.parte}</h4>}<a href={url(i)} aria-current={i === k ? "step" : undefined} onClick={() => setIndice(false)}><i className={vistas.includes(i) ? "vista" : ""}>{i + 1}</i><span>{x.t}</span>{icone(x.t)}</a></Fragment>)}</div>}
        <a className="vo" href={antes} aria-disabled={antes ? undefined : true}><ArrowLeft size={19} aria-hidden="true" /><span className="txt">Voltar</span></a>
        <button className="onde" aria-expanded={indice} onClick={() => setIndice(!indice)}>
          <span><b>Etapa {k + 1} de {total}</b><em>{etapas[k].t}</em><ChevronUp size={18} aria-hidden="true" /></span>
          <i className="barra"><b style={{ width: `${((k + 1) / total) * 100}%` }} /></i>
        </button>
        {ultima
          ? <a className="bt" href={depois} aria-disabled={segue ? undefined : true}>{proxima ? "Próxima aula" : "Ver aulas"}{segue ? <ArrowRight size={19} aria-hidden="true" /> : <Lock size={18} aria-label="fechada" />}</a>
          : <a className="bt" href={depois}>Avançar<ArrowRight size={19} aria-hidden="true" /></a>}
      </div>
    </>
  );
}
