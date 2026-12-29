import { CalendarDays, Check, ChevronDown, LayoutGrid, Lock, Moon, Search, ShieldCheck, Sun, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { etapasDa, inicioDo } from "../aulas";
import { buscar } from "../busca";
import { useAbertas, useSessao } from "../conta";
import { so } from "../dados/so";
import { porUnidade, unidadeDo } from "../dados/unidades";
import { acoes, progresso, useEstado } from "../estado";
import { ehAula, type Aula } from "../tipos";
import { Avatar } from "./Moldura";

export function Lateral({ aulas, atual, oc, perfil, plano, painel, aberta, fechar }: { aulas: Aula[]; atual?: number; oc?: number; perfil: boolean; plano: boolean; painel: boolean; aberta: boolean; fechar: () => void }) {
  const e = useEstado(), { usuario, papel } = useSessao(), abre = useAbertas();
  const [q, setQ] = useState("");
  const campo = useRef<HTMLInputElement>(null), raiz = useRef<HTMLElement>(null);
  const unidades = useMemo(() => porUnidade(aulas), [aulas]);
  const daAtual = oc ? unidadeDo(oc) : aulas.find((a) => a.n === atual)?.bloco;
  const [abertas, setAbertas] = useState<string[]>(() => [daAtual ?? unidades[0].nome]);
  useEffect(() => { if (daAtual) setAbertas((x) => (x.includes(daAtual) ? x : [...x, daAtual])); }, [daAtual]);
  const achados = useMemo(() => buscar(aulas.map((aula) => ({ aula, etapas: etapasDa(aula) })), q), [aulas, q]);

  // Ctrl+K (ou Cmd+K) leva à busca. Na gaveta, Esc fecha.
  useEffect(() => {
    const t = (x: KeyboardEvent) => {
      if ((x.ctrlKey || x.metaKey) && x.key.toLowerCase() === "k") { x.preventDefault(); campo.current?.focus(); }
      else if (x.key === "Escape" && aberta) fechar();
    };
    addEventListener("keydown", t);
    return () => removeEventListener("keydown", t);
  }, [aberta, fechar]);
  useEffect(() => { if (aberta) raiz.current?.querySelector<HTMLElement>("a")?.focus(); }, [aberta]);

  const escuro = e.tema ? e.tema === "escuro" : matchMedia("(prefers-color-scheme: dark)").matches;
  const sair = () => { setQ(""); fechar(); };

  return (
    <aside className="lateral" ref={raiz} aria-label="Navegação">
      <div className="lat-topo">
        <a className="marca" href="#aulas" onClick={sair}><img src={`${import.meta.env.BASE_URL}icone.svg`} alt="" width="32" height="32" /><span>Sala<b>Hub</b></span></a>
        <button className="ic so-gaveta" aria-label="Fechar o menu" onClick={fechar}><X size={20} /></button>
      </div>
      <div className="busca"><Search size={18} aria-hidden="true" />
        <input ref={campo} id="busca" type="search" placeholder="Buscar conteúdo" aria-label="Buscar conteúdo" value={q} onChange={(x) => setQ(x.target.value)}
          onKeyDown={(x) => { if (x.key === "Escape") setQ(""); if (x.key === "Enter" && achados[0]) { location.hash = `so-${achados[0].aula.n}${achados[0].etapa ? `-${achados[0].etapa + 1}` : ""}`; sair(); } }} />
        {!q && <kbd>Ctrl K</kbd>}
      </div>

      <nav className="lat-nav" aria-label="Aulas">
        {q.trim() ? (
          <div aria-live="polite">
            <p className="lat-rot">{achados.length ? `${achados.length} ${achados.length === 1 ? "aula encontrada" : "aulas encontradas"}` : "Nada encontrado. Tente outra palavra."}</p>
            {achados.map((x) => <a key={x.aula.n} className="lat-aula" href={`#so-${x.aula.n}${x.etapa ? `-${x.etapa + 1}` : ""}`} onClick={sair}><i>{x.aula.n}</i><span>Aula {x.aula.n}: {x.aula.titulo}{x.trecho && <small>{x.trecho}</small>}</span></a>)}
          </div>
        ) : (
          <>
            <a className="lat-item" href="#aulas" aria-current={atual || perfil || plano || painel ? undefined : "page"} onClick={sair}><LayoutGrid size={19} aria-hidden="true" />Todas as aulas</a>
            <a className="lat-item" href="#plano" aria-current={plano ? "page" : undefined} onClick={sair}><CalendarDays size={19} aria-hidden="true" />Plano e cronograma</a>
            {papel === "administrador" && <a className="lat-item" href="#painel" aria-current={painel ? "page" : undefined} onClick={sair}><ShieldCheck size={19} aria-hidden="true" />Painel administrativo</a>}
            <p className="lat-rot">{so.nome}</p>
            {unidades.map((u) => {
              const on = abertas.includes(u.nome), [num, nome] = u.nome.split(": ");
              return (
                <div key={u.nome} className="unid">
                  <button aria-expanded={on} onClick={() => setAbertas(on ? abertas.filter((x) => x !== u.nome) : [...abertas, u.nome])}><span><small>{num}</small>{nome}</span><ChevronDown size={18} aria-hidden="true" /></button>
                  {on && u.itens.map(({ aula: a, num, titulo }) => {
                    const feita = progresso(e, a.n, etapasDa(a).length) === 100, aqui = oc ? oc === num : a.n === atual;
                    return <a key={num} className="lat-aula" href={`#so-${a.n}${num === a.oc[0].num ? "" : `-${inicioDo(a, num)}`}`} aria-current={aqui ? "page" : undefined} onClick={sair}><span><small><b>OC {num}</b>Aula {a.n}, {a.data}{feita ? <Check size={15} aria-label="Concluída" /> : !abre(a.n) && <Lock size={13} aria-label="Fechada" />}</small>{titulo}</span></a>;
                  })}
                </div>
              );
            })}
            <p className="lat-rot">Avaliações</p>
            {so.aulas.filter((x) => !ehAula(x)).map((x) => <p key={x.data} className="lat-prova"><b>{x.titulo.split(" ").at(-1)}</b><span>{x.data}{"prova" in x && <small>{x.prova.replace("Conforme o plano de ensino: ", "")}</small>}</span></p>)}
          </>
        )}
      </nav>
      <div className="lat-pe">
        {usuario && <a className="lat-conta" href="#perfil" aria-current={perfil ? "page" : undefined} onClick={sair}><Avatar nome={usuario.nome || usuario.email} foto={usuario.foto} /><span><b>{usuario.nome || "Meu perfil"}</b><small>{papel === "administrador" ? "Administrador" : usuario.email}</small></span></a>}
      <button className="lat-item tema" onClick={() => acoes.tema(escuro ? "claro" : "escuro")}>{escuro ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}{escuro ? "Tema claro" : "Tema escuro"}</button>
      </div>
    </aside>
  );
}
