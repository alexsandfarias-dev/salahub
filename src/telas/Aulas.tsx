import { ArrowRight, Check, Menu, Star } from "lucide-react";
import { useState } from "react";
import { etapasDa, temSimulacoes } from "../aulas";
import { contasLigadas, useSessao } from "../conta";
import { so } from "../dados/so";
import { acoes, progresso, useEstado } from "../estado";
import type { Aula } from "../tipos";

const FILTROS = ["Todas", "Em andamento", "Concluídas", "Favoritas"] as const;
type Filtro = (typeof FILTROS)[number];
const VAZIO: Record<Filtro, string> = { Todas: "", "Em andamento": "Nenhuma aula em andamento. Abra uma aula para começar.", Concluídas: "Nenhuma aula concluída ainda.", Favoritas: "Nenhuma favorita ainda. Use a estrela de uma aula para guardá-la aqui." };

export function Aulas({ aulas, menu }: { aulas: Aula[]; menu: () => void }) {
  const e = useEstado(), { fase, usuario } = useSessao();
  const [filtro, setFiltro] = useState<Filtro>("Todas");
  const itens = aulas.map((a) => { const total = etapasDa(a).length; return { a, total, p: progresso(e, a.n, total), fav: !!e.favoritas[a.n] }; });
  const passa = (f: Filtro) => itens.filter((x) => (f === "Todas" ? true : f === "Favoritas" ? x.fav : f === "Concluídas" ? x.p === 100 : x.p > 0 && x.p < 100));
  const lista = passa(filtro);

  // Continua a última aula aberta; se ela terminou, sugere a seguinte.
  const recente = itens.find((x) => x.a.n === e.recente);
  const seguir = recente && recente.p === 100 ? itens[recente.a.n] : recente;
  const alvo = seguir ?? itens.find((x) => x.p < 100) ?? itens[0];
  const etapa = alvo.p < 100 ? (e.ultima[alvo.a.n] ?? 0) : 0;

  return (
    <main className="pag">
      <div className="pag-topo"><button className="ic" aria-label="Menu" onClick={menu}><Menu size={21} /></button></div>
      <h1>{usuario ? `Olá, ${usuario.nome.trim().split(/\s+/)[0] || "que bom ver você"}` : so.nome}</h1>
      <p className="sub">{usuario && `${so.nome}, `}{usuario ? "semestre" : "Semestre"} {so.semestre}, {so.dia}</p>

      {usuario && e.temLocal && e.carregado && <div className="faixa"><p><b>Há progresso de antes do login neste navegador.</b> Se for seu, traga para a sua conta.</p><div><button className="bt" onClick={acoes.trazerLocal}>Trazer para a conta</button><button className="vo" onClick={acoes.naoTrazer}>Não é meu</button></div></div>}
      {contasLigadas && (fase === "fora" || fase === "falhou") && <div className="faixa"><p><b>Estude em qualquer aparelho.</b> Com uma conta, seu progresso e suas anotações acompanham você.</p><div><a className="vo" href="#cadastro">Criar conta</a><a className="vo" href="#entrar">Entrar</a></div></div>}

      <a className="seguir" href={`#so-${alvo.a.n}${etapa ? `-${etapa + 1}` : ""}`}>
        <div><small>{alvo.p === 100 ? "Você concluiu todas as aulas" : alvo.p ? "Continue de onde parou" : recente ? "Próxima aula" : "Comece por aqui"}</small><strong>Aula {alvo.a.n}: {alvo.a.titulo}</strong>{alvo.p > 0 && alvo.p < 100 && <span>Etapa {etapa + 1} de {alvo.total}: {etapasDa(alvo.a)[etapa].t}</span>}</div>
        <span className="bt">{alvo.p === 100 ? "Rever" : alvo.p ? "Continuar" : "Começar"}<ArrowRight size={19} aria-hidden="true" /></span>
      </a>

      <div className="filtros" role="group" aria-label="Filtrar aulas">{FILTROS.map((f) => <button key={f} aria-pressed={f === filtro} onClick={() => setFiltro(f)}>{f}<small>{passa(f).length}</small></button>)}</div>
      {lista.length ? (
        [...new Set(lista.map((x) => x.a.bloco))].map((u) => <section key={u} className="unidade-l"><h2>{u}</h2>
        <ul className="cartoes">{lista.filter((x) => x.a.bloco === u).map(({ a, total, p, fav }) => (
          <li key={a.n} className="cartao">
            <button className="ic estrela" aria-pressed={fav} aria-label={`${fav ? "Tirar das favoritas" : "Favoritar"}: Aula ${a.n}`} onClick={() => acoes.favoritar(a.n)}><Star size={19} /></button>
            <small>{a.data}</small>
            <h2><a href={`#so-${a.n}`}>Aula {a.n}</a></h2>
            <ul className="ocs">{a.oc.map((o) => <li key={o.num}><b>OC {o.num}:</b> {o.titulo}</li>)}</ul>
            <p>{total} etapas{temSimulacoes(a) && ", com simuladores"}</p>
            <div className="cart-pe">{p === 100 ? <span className="ok"><Check size={17} aria-hidden="true" />Concluída</span> : p ? <><i className="barra"><b style={{ width: `${p}%` }} /></i><span>{p}%</span></> : <span>Não iniciada</span>}</div>
          </li>
        ))}</ul></section>)
      ) : <p className="vazio">{VAZIO[filtro]}</p>}
      <footer>Prof. Alexsander Farias. {usuario ? "O progresso e as anotações ficam na sua conta." : "O progresso e as anotações ficam só neste navegador."} <a href="#privacidade">Privacidade</a></footer>
    </main>
  );
}
