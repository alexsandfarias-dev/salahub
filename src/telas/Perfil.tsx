import { BookOpenCheck, Download, KeyRound, LogOut, Menu, NotebookPen, Star, Trash2 } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { etapasDa } from "../aulas";
import { conta, mensagem, useFicha, useSessao } from "../conta";
import { so } from "../dados/so";
import { progresso, useEstado } from "../estado";
import { completa, lerFicha } from "../turma";
import type { Aula } from "../tipos";
import { CamposFicha } from "./CamposFicha";
import { Avatar } from "./Moldura";

export function Perfil({ aulas, menu }: { aulas: Aula[]; menu: () => void }) {
  const { fase, usuario: u, papel } = useSessao(), e = useEstado(), guardada = useFicha(u?.uid), aluno = papel !== "administrador";
  const [nome, setNome] = useState(u?.nome ?? ""), [ficha, setFicha] = useState(() => lerFicha({}));
  const [aviso, setAviso] = useState<{ ok: boolean; texto: string } | null>(null), [ocupado, setOcupado] = useState(false), [senha, setSenha] = useState("");
  const janela = useRef<HTMLDialogElement>(null), [erroExcluir, setErroExcluir] = useState("");
  useEffect(() => { document.title = "Meu perfil | SalaHub"; }, []);
  useEffect(() => { if (fase === "fora" || fase === "falhou") location.hash = "entrar"; }, [fase]);
  useEffect(() => { if (guardada) setFicha(guardada); }, [guardada]);
  useEffect(() => { setNome(u?.nome ?? ""); }, [u?.nome]);
  if (!u) return <main className="pag"><p className="sub">Carregando seu perfil</p></main>;

  const concluidas = aulas.filter((a) => progresso(e, a.n, etapasDa(a).length) === 100).length;
  const etapas = aulas.reduce((s, a) => s + etapasDa(a).length, 0), vistas = aulas.reduce((s, a) => s + (e.vistas[a.n] ?? []).filter((k) => k < etapasDa(a).length).length, 0);
  const comNota = aulas.filter((a) => e.notas[a.n]?.trim());
  const favoritas = Object.values(e.favoritas).filter(Boolean).length, aulasDe = (n: number) => (n === 1 ? "aula" : "aulas");
  const mudou = nome.trim() !== u.nome || (aluno && !!guardada && JSON.stringify(lerFicha({ ...ficha })) !== JSON.stringify(guardada));

  const fazer = async (f: () => Promise<void>, texto: string) => {
    setOcupado(true); setAviso(null);
    try { await f(); setAviso({ ok: true, texto }); } catch (x) { setAviso({ ok: false, texto: mensagem(x) ?? "" }); } finally { setOcupado(false); }
  };
  const salvar = (x: FormEvent) => {
    x.preventDefault();
    if (!nome.trim()) return setAviso({ ok: false, texto: "Informe seu nome." });
    const f = lerFicha({ ...ficha });
    if (aluno && !completa(f)) return setAviso({ ok: false, texto: "Preencha todos os campos." });
    void fazer(() => (aluno ? conta.completar(nome, f) : conta.renomear(nome)), "Perfil salvo.");
  };
  const baixar = () => {
    const d = { nome: u.nome, email: u.email, ...guardada, disciplina: so.nome, etapasVistas: e.vistas, favoritas: Object.keys(e.favoritas).filter((n) => e.favoritas[n]).map(Number), anotacoes: e.notas };
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: "application/json" })); a.download = "meus-dados-salahub.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const excluir = async (x: FormEvent) => {
    x.preventDefault(); setOcupado(true); setErroExcluir("");
    try { await conta.excluir(senha); location.hash = "aulas"; } catch (y) { setErroExcluir(mensagem(y) ?? ""); } finally { setOcupado(false); setSenha(""); }
  };

  return (
    <main className="pag perfil">
      <div className="pag-topo"><button className="ic" aria-label="Menu" onClick={menu}><Menu size={21} /></button></div>
      <div className="quem"><Avatar nome={u.nome || u.email} foto={u.foto} grande /><div><h1>{u.nome || "Meu perfil"}</h1><p className="sub">{u.email}</p></div></div>

      <section className="caixa">
        <h2>Seu progresso em {so.nome}</h2>
        <div className="barra-g"><i className="barra"><b style={{ width: `${(vistas / etapas) * 100}%` }} /></i><span>{vistas} de {etapas} etapas</span></div>
        <ul className="marcos">
          <li><i><BookOpenCheck size={21} aria-hidden="true" /></i><div><b>{concluidas} de {aulas.length}</b>aulas concluídas</div></li>
          <li><i><Star size={21} aria-hidden="true" /></i><div><b>{favoritas}</b>{aulasDe(favoritas)} {favoritas === 1 ? "favorita" : "favoritas"}</div></li>
          <li><i><NotebookPen size={21} aria-hidden="true" /></i><div><b>{comNota.length}</b>{aulasDe(comNota.length)} com anotações</div></li>
        </ul>
        {comNota.length > 0 && <div className="lista-notas"><h3>Suas anotações</h3>{comNota.map((a) => <a key={a.n} href={`#so-${a.n}-${(e.ultima[a.n] ?? 0) + 1}`}><b>Aula {a.n}: {a.titulo}</b><span>{e.notas[a.n].trim()}</span></a>)}</div>}
      </section>

      <section className="caixa">
        <h2>Seus dados</h2>
        <form onSubmit={salvar} className="dois-campos">
          <label className="inteiro">Nome<input id="p-nome" autoComplete="name" required maxLength={80} value={nome} onChange={(x) => setNome(x.target.value)} /></label>
          {aluno && <CamposFicha ficha={ficha} mudar={setFicha} desligado={!guardada} />}
          <div className="linha"><button className="bt" disabled={ocupado || !mudou}>Salvar</button>{aviso && aviso.texto && <p className={aviso.ok ? "certo-t" : "erro"} role={aviso.ok ? "status" : "alert"}>{aviso.texto}</p>}</div>
        </form>
      </section>

      <section className="caixa">
        <h2>Conta e privacidade</h2>
        <div className="botoes">
          {u.temSenha && <button disabled={ocupado} onClick={() => fazer(() => conta.recuperar(u.email), "Enviamos um link para trocar a senha.")}><KeyRound size={19} aria-hidden="true" />Trocar a senha</button>}
          <button onClick={baixar}><Download size={19} aria-hidden="true" />Baixar meus dados</button>
          <button onClick={() => void conta.sair().then(() => { location.hash = "aulas"; })}><LogOut size={19} aria-hidden="true" />Sair</button>
          <button className="perigo" onClick={() => { setErroExcluir(""); janela.current?.showModal(); }}><Trash2 size={19} aria-hidden="true" />Excluir a conta</button>
        </div>
        <p className="miudo">Veja o que guardamos na <a href="#privacidade">Política de Privacidade</a>.</p>
      </section>

      <dialog ref={janela} className="janela" aria-labelledby="ex-t">
        <form onSubmit={excluir}>
          <h2 id="ex-t">Excluir sua conta?</h2>
          <p>Seu progresso, suas favoritas e suas anotações serão apagados. Não dá para desfazer.</p>
          {u.temSenha ? <label>Confirme com sua senha<input id="ex-senha" type="password" autoComplete="current-password" required value={senha} onChange={(x) => setSenha(x.target.value)} /></label> : <p>Para confirmar, o Google vai pedir que você escolha sua conta outra vez.</p>}
          {erroExcluir && <p className="erro" role="alert">{erroExcluir}</p>}
          <div className="linha"><button type="button" className="vo" onClick={() => janela.current?.close()}>Cancelar</button><button className="bt perigo-c" disabled={ocupado}>Excluir a conta</button></div>
        </form>
      </dialog>
    </main>
  );
}
