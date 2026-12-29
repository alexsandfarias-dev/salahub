// Painel do administrador: quem se cadastrou, quem é da turma e quem espera liberação. As regras do banco garantem que só ele leia e mude isso.
import { Check, Copy, Menu, Search, Send, UserPlus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { mostrar, passou, podeLiberar, type Notas } from "../atividade";
import { conta, demonstracao, mensagem } from "../conta";
import { administrador } from "../conta/config";
import { so } from "../dados/so";
import { ehAula } from "../tipos";
import { cruzar, lerLista, type Aluno, type Cadastro, type Pessoa, type Situacao } from "../turma";

type Filtro = "todos" | Situacao;
const FILTROS: [Filtro, string][] = [["todos", "Todos"], ["fora", "Fora da turma"], ["turma", "Na turma"], ["sem-conta", "Ainda sem conta"]];
const VAZIO: Record<Filtro, string> = { todos: "Ninguém se cadastrou ainda. Comece incluindo os alunos da turma.", fora: "Ninguém esperando liberação.", turma: "Nenhum aluno da turma criou conta ainda.", "sem-conta": "Todos os alunos da lista já criaram conta." };
const NOME: Record<Situacao, string> = { fora: "Fora da turma", turma: "Na turma", "sem-conta": "Na turma, ainda sem conta" };
const CONVITE = (link: string) => `Olá! Para acessar as aulas de Sistemas Operacionais no SalaHub, faça seu cadastro aqui:\n${link}\n\nPreencha seus dados, confirme pelo link que chega no seu e-mail (veja também o spam) e aguarde a minha liberação.\n\nProf. Alexsander Farias`;
const DATAS = so.aulas.filter(ehAula).map((a) => { const [d, m] = a.data.split("/").map(Number); return new Date(so.ano, m! - 1, d); });
const conte = (n: number) => `${n} ${n === 1 ? "aluno" : "alunos"}`;
const quando = (d: Date | null) => {
  if (!d) return "";
  const hoje = new Date(), meia = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime(), dias = Math.round((meia(hoje) - meia(d)) / 864e5);
  return `Último acesso: ${dias <= 0 ? "hoje" : dias === 1 ? "ontem" : d.toLocaleDateString("pt-BR")}`;
};

export function Painel({ menu }: { menu: () => void }) {
  const [alunos, setAlunos] = useState<Aluno[] | null>(null), [cadastros, setCadastros] = useState<Cadastro[] | null>(null), [falhou, setFalhou] = useState(false), [notas, setNotas] = useState<Map<string, Notas>>(new Map());
  const [filtro, setFiltro] = useState<Filtro>("todos"), [q, setQ] = useState(""), [texto, setTexto] = useState("");
  const [ocupado, setOcupado] = useState(false), [aviso, setAviso] = useState<{ ok: boolean; texto: string } | null>(null), [sai, setSai] = useState<Pessoa | null>(null), [abrir, setAbrir] = useState<{ quem: Pessoa; aula: number } | null>(null);
  const [convite, setConvite] = useState(() => CONVITE(`${location.origin}${location.pathname}#cadastro`)), [copiou, setCopiou] = useState("");
  const incluir = useRef<HTMLDialogElement>(null), retirar = useRef<HTMLDialogElement>(null), enviar = useRef<HTMLDialogElement>(null), todos = useRef<HTMLDialogElement>(null), adiante = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    document.title = "Painel administrativo | SalaHub";
    const erro = () => setFalhou(true), a = conta.ouvirTurma(setAlunos, erro), b = conta.ouvirCadastros(setCadastros, erro), c = conta.ouvirTodasNotas(setNotas, erro);
    return () => { a(); b(); c(); };
  }, []);
  const pessoas = alunos && cadastros ? cruzar(alunos, cadastros, demonstracao ? "admin@exemplo.com" : administrador) : null;
  const uidDe = new Map(cadastros?.map((c) => [c.email.toLowerCase(), c.uid])), minhas = (email: string) => notas.get(uidDe.get(email) ?? "") ?? {}, notasDe = (email: string) => Object.entries(minhas(email));
  const proxima = (x: Pessoa) => (x.situacao === "turma" ? podeLiberar(minhas(x.email), x.ate, DATAS, new Date()) : null);
  const p = q.trim().toLowerCase(), de = (f: Filtro) => (pessoas ?? []).filter((x) => f === "todos" || x.situacao === f);
  const lista = de(filtro).filter((x) => `${x.nome} ${x.email} ${x.dados}`.toLowerCase().includes(p));
  const lido = lerLista(texto), tem = new Set(alunos?.map((a) => a.email)), novos = lido.alunos.filter((a) => !tem.has(a.email)), ja = lido.alunos.length - novos.length;
  const fazer = async (f: () => Promise<void>, certo: string) => {
    setOcupado(true); setAviso(null);
    try { await f(); setAviso({ ok: true, texto: certo }); } catch (e) { setAviso({ ok: false, texto: mensagem(e) ?? "" }); } finally { setOcupado(false); }
  };
  const copiar = async () => { try { await navigator.clipboard.writeText(convite); setCopiou("Copiado"); } catch { setCopiou("Selecione o texto e copie"); } setTimeout(() => setCopiou(""), 2500); };
  return (
    <main className="pag perfil painel">
      <div className="pag-topo"><button className="ic" aria-label="Menu" onClick={menu}><Menu size={21} /></button></div>
      <div className="painel-topo"><div><h1>Painel administrativo</h1><p className="sub">Só quem está na turma consegue ver as aulas.</p></div><div className="linha"><button className="bt" onClick={() => enviar.current?.showModal()}><Send size={18} aria-hidden="true" />Enviar formulário</button><button className="vo" disabled={!pessoas} onClick={() => { setTexto(""); setAviso(null); incluir.current?.showModal(); }}><UserPlus size={19} aria-hidden="true" />Incluir por lista</button></div></div>
      {falhou && <p className="erro" role="alert">Não foi possível ler os cadastros. Verifique a internet e atualize a página.</p>}
      {!pessoas ? !falhou && <p className="sub">Carregando os cadastros</p> : (
        <>
          <div className="filtros" role="group" aria-label="Filtrar pessoas">{FILTROS.map(([f, nome]) => <button key={f} aria-pressed={f === filtro} onClick={() => setFiltro(f)}>{nome}<small>{de(f).length}</small></button>)}</div>
          <section className="caixa">
            <div className="busca turma-busca"><Search size={18} aria-hidden="true" /><input type="search" aria-label="Procurar pessoa" placeholder="Procurar por nome, e-mail, matrícula ou turma" value={q} onChange={(e) => setQ(e.target.value)} /></div>
            {filtro === "fora" && lista.length > 1 && <button className="vo" disabled={ocupado} onClick={() => todos.current?.showModal()}>Liberar os {lista.length} desta lista</button>}
            <p className={aviso?.ok ? "certo-t" : "erro"} role="status">{aviso?.texto}</p>
            {lista.length ? (
              <ul className="alunos">{lista.map((x) => (
                <li key={x.email}>
                  <div className="quem-e"><b>{x.nome || x.email}</b>{x.nome && <small>{x.email}</small>}{x.dados && <small>{x.dados}</small>}{notasDe(x.email).length > 0 && <small className="notas-de">{notasDe(x.email).map(([n, v]) => <span key={n} className={passou(v) ? "" : "abaixo"}>Aula {n}: <b>{mostrar(v.melhor)}</b>{v.tentativas > 1 && ` em ${v.tentativas} tentativas`}</span>)}</small>}{x.ate > 1 && <small>Aberto pelo professor até a Aula {x.ate}</small>}{proxima(x) && <button className="abrir" disabled={ocupado} onClick={() => { setAbrir({ quem: x, aula: proxima(x)! }); adiante.current?.showModal(); }}>Abrir a Aula {proxima(x)}</button>}</div>
                  <div className="como-esta"><span className={`selo ${x.situacao}`}>{NOME[x.situacao]}</span><small>{[x.situacao !== "sem-conta" && !x.confirmado && "E-mail não confirmado", quando(x.acesso)].filter(Boolean).join(". ")}</small></div>
                  {x.situacao === "fora"
                    ? <button className="bt" disabled={ocupado} aria-label={`Liberar ${x.nome || x.email}`} onClick={() => void fazer(() => conta.incluir([{ email: x.email, nome: x.nome }]), `${x.nome || x.email} agora faz parte da turma.`)}>Liberar</button>
                    : <button className="vo" disabled={ocupado} aria-label={`Retirar ${x.nome || x.email}`} onClick={() => { setSai(x); retirar.current?.showModal(); }}>Retirar</button>}
                </li>
              ))}</ul>
            ) : <p className="sub">{p ? "Ninguém encontrado." : VAZIO[filtro]}</p>}
          </section>
        </>
      )}

      <dialog ref={enviar} className="janela larga" aria-labelledby="en-t">
        <h2 id="en-t">Enviar o formulário aos alunos</h2>
        <label className="mt-3">Mensagem<textarea className="colar" rows={9} value={convite} onChange={(e) => setConvite(e.target.value)} /></label>
        <p className="miudo mb-4">Quem preencher aparece aqui como "Fora da turma". O acesso só abre quando você liberar.</p>
        <div className="linha"><button className="vo" onClick={() => enviar.current?.close()}>Fechar</button><button className="vo" onClick={() => void copiar()}>{copiou === "Copiado" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}<span aria-live="polite">{copiou || "Copiar"}</span></button><a className="bt" href={`https://wa.me/?text=${encodeURIComponent(convite)}`} target="_blank" rel="noopener">Abrir no WhatsApp</a></div>
      </dialog>

      <dialog ref={todos} className="janela" aria-labelledby="to-t">
        <h2 id="to-t">Liberar {conte(lista.length)}?</h2>
        <p className="mt-2 mb-4">Todos os que aparecem agora na lista passam a ver as aulas. Confira se são mesmo da sua turma.</p>
        <div className="linha"><button className="vo" onClick={() => todos.current?.close()}>Cancelar</button><button className="bt" onClick={() => { todos.current?.close(); void fazer(() => conta.incluir(lista.map((x) => ({ email: x.email, nome: x.nome }))), `${conte(lista.length)} na turma.`); }}>Liberar todos</button></div>
      </dialog>

      <dialog ref={adiante} className="janela" aria-labelledby="ab-t">
        <h2 id="ab-t">Abrir a Aula {abrir?.aula}?</h2>
        <p className="mt-2 mb-4"><b>{abrir?.quem.nome || abrir?.quem.email}</b> {abrir && notas.get(uidDe.get(abrir.quem.email) ?? "")?.[abrir.aula - 1] ? "não alcançou 6,0" : "não fez a atividade"} na Aula {(abrir?.aula ?? 2) - 1}. Só esta aula abre a mais. Para seguir, vale a regra de sempre.</p>
        <div className="linha"><button className="vo" onClick={() => adiante.current?.close()}>Cancelar</button><button className="bt" onClick={() => { const a = abrir; adiante.current?.close(); if (a) void fazer(() => conta.abrirAte(a.quem.email, a.aula), `Aula ${a.aula} aberta para ${a.quem.nome || a.quem.email}.`); }}>Abrir aula</button></div>
      </dialog>

      <dialog ref={incluir} className="janela larga" aria-labelledby="in-t">
        <form onSubmit={(e) => { e.preventDefault(); incluir.current?.close(); void fazer(() => conta.incluir(novos), `${conte(novos.length)} ${novos.length === 1 ? "incluído" : "incluídos"} na turma.`); }}>
          <h2 id="in-t">Incluir alunos na turma</h2>
          <label>Cole a lista, com um aluno por linha<textarea id="colar" className="colar" rows={7} spellCheck={false} placeholder={"Ana Souza; ana.souza@exemplo.com\nBruno Lima; bruno.lima@exemplo.com"} value={texto} onChange={(e) => setTexto(e.target.value)} /></label>
          <p className="miudo" role="status">{texto.trim() ? [ja && `${conte(ja)} já ${ja === 1 ? "está" : "estão"} na turma`, lido.semEmail.length && `${lido.semEmail.length} ${lido.semEmail.length === 1 ? "linha" : "linhas"} sem e-mail: ${lido.semEmail.slice(0, 3).join(", ").slice(0, 90)}`].filter(Boolean).join(". ") : "Pode copiar direto de uma planilha. O nome é opcional, o e-mail não."}</p>
          <div className="linha"><button type="button" className="vo" onClick={() => incluir.current?.close()}>Cancelar</button><button className="bt" disabled={!novos.length}>{novos.length ? `Incluir ${conte(novos.length)}` : "Incluir"}</button></div>
        </form>
      </dialog>

      <dialog ref={retirar} className="janela" aria-labelledby="sai-t">
        <h2 id="sai-t">Retirar da turma?</h2>
        <p className="mt-2 mb-4"><b>{sai?.nome || sai?.email}</b> {sai?.situacao === "sem-conta" ? "sai da lista e não vai conseguir ver as aulas." : "perde o acesso às aulas na hora. O progresso e as anotações continuam guardados, caso você libere de novo."}</p>
        <div className="linha"><button className="vo" onClick={() => retirar.current?.close()}>Cancelar</button><button className="bt perigo-c" onClick={() => { const a = sai; retirar.current?.close(); if (a) void fazer(() => conta.remover(a.email), `${a.nome || a.email} saiu da turma.`); }}>Retirar da turma</button></div>
      </dialog>
    </main>
  );
}
