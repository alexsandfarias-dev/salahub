// Lista de quem pode entrar. Só o professor abre esta tela, e as regras do banco garantem isso.
import { Menu, Search, Trash2, UserPlus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { conta, mensagem } from "../conta";
import { lerLista, type Aluno } from "../turma";

const ordem = (a: Aluno, b: Aluno) => (a.nome || a.email).localeCompare(b.nome || b.email, "pt-BR");
const conte = (n: number) => `${n} ${n === 1 ? "aluno" : "alunos"}`;

export function Turma({ menu }: { menu: () => void }) {
  const [lista, setLista] = useState<Aluno[] | null>(null), [falhou, setFalhou] = useState(false);
  const [texto, setTexto] = useState(""), [q, setQ] = useState(""), [ocupado, setOcupado] = useState(false);
  const [aviso, setAviso] = useState<{ ok: boolean; texto: string } | null>(null), [sai, setSai] = useState<Aluno | null>(null);
  const janela = useRef<HTMLDialogElement>(null);
  useEffect(() => { document.title = "Turma | SalaHub"; return conta.ouvirTurma((l) => { setLista([...l].sort(ordem)); setFalhou(false); }, () => setFalhou(true)); }, []);
  const lido = lerLista(texto), tem = new Set(lista?.map((a) => a.email)), novos = lido.alunos.filter((a) => !tem.has(a.email)), ja = lido.alunos.length - novos.length;
  const p = q.trim().toLowerCase(), achados = (lista ?? []).filter((a) => `${a.nome} ${a.email}`.toLowerCase().includes(p));
  const fazer = async (f: () => Promise<void>, certo: string) => {
    setOcupado(true); setAviso(null);
    try { await f(); setAviso({ ok: true, texto: certo }); return true; } catch (e) { setAviso({ ok: false, texto: mensagem(e) ?? "" }); return false; } finally { setOcupado(false); }
  };
  const incluir = async () => { if (await fazer(() => conta.incluir(novos), `${conte(novos.length)} ${novos.length === 1 ? "incluído" : "incluídos"}.`)) setTexto(""); };
  return (
    <main className="pag perfil">
      <div className="pag-topo"><button className="ic" aria-label="Menu" onClick={menu}><Menu size={21} /></button></div>
      <h1>Turma</h1>
      <p className="sub">Só quem está nesta lista consegue ver as aulas.</p>

      <section className="caixa">
        <h2>Incluir alunos</h2>
        <label htmlFor="colar">Cole a lista, com um aluno por linha</label>
        <textarea id="colar" className="colar" rows={5} spellCheck={false} placeholder={"Ana Souza; ana.souza@exemplo.com\nBruno Lima; bruno.lima@exemplo.com"} value={texto} onChange={(e) => { setTexto(e.target.value); setAviso(null); }} />
        <p className="miudo">Pode copiar direto de uma planilha. O nome é opcional, o e-mail não.</p>
        <div className="linha">
          <button className="bt" disabled={ocupado || !lista || !novos.length} onClick={() => void incluir()}><UserPlus size={19} aria-hidden="true" />{novos.length ? `Incluir ${conte(novos.length)}` : "Incluir"}</button>
          {texto.trim() && <p className="miudo" role="status">{[ja && `${conte(ja)} já ${ja === 1 ? "está" : "estão"} na lista`, lido.semEmail.length && `${lido.semEmail.length} ${lido.semEmail.length === 1 ? "linha" : "linhas"} sem e-mail: ${lido.semEmail.slice(0, 3).join(", ").slice(0, 90)}`].filter(Boolean).join(". ")}</p>}
          {aviso?.texto && <p className={aviso.ok ? "certo-t" : "erro"} role="status">{aviso.texto}</p>}
        </div>
      </section>

      <section className="caixa">
        <h2>Quem pode entrar{lista && `: ${conte(lista.length)}`}</h2>
        {falhou && <p className="erro" role="alert">Não foi possível ler a lista. Verifique a internet e se as regras do banco foram publicadas.</p>}
        {!lista ? !falhou && <p className="sub">Carregando a lista</p> : !lista.length ? <p className="sub">A lista está vazia. Por enquanto, só você consegue entrar.</p> : (
          <>
            <div className="busca turma-busca"><Search size={18} aria-hidden="true" /><input type="search" aria-label="Procurar aluno" placeholder="Procurar por nome ou e-mail" value={q} onChange={(e) => setQ(e.target.value)} /></div>
            <ul className="alunos">{achados.map((a) => <li key={a.email}><span><b>{a.nome || a.email}</b>{a.nome && <small>{a.email}</small>}</span><button className="ic" aria-label={`Tirar ${a.nome || a.email} da turma`} title="Tirar da turma" onClick={() => { setSai(a); janela.current?.showModal(); }}><Trash2 size={19} /></button></li>)}</ul>
            {!achados.length && <p className="sub">Ninguém com esse nome ou e-mail.</p>}
          </>
        )}
      </section>

      <dialog ref={janela} className="janela" aria-labelledby="sai-t">
        <h2 id="sai-t">Tirar da turma?</h2>
        <p className="mt-2 mb-4"><b>{sai?.nome || sai?.email}</b> perde o acesso às aulas na hora. O progresso e as anotações continuam guardados, caso você inclua de novo.</p>
        <div className="linha"><button className="vo" onClick={() => janela.current?.close()}>Cancelar</button><button className="bt perigo-c" onClick={() => { const a = sai; janela.current?.close(); if (a) void fazer(() => conta.remover(a.email), "Aluno tirado da turma."); }}>Tirar da turma</button></div>
      </dialog>
    </main>
  );
}
