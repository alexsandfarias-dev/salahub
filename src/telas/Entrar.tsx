import { Check, Eye, EyeOff, FlaskConical, NotebookPen, Smartphone } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { conta, demonstracao, mensagem, useSessao } from "../conta";
import { lerFicha } from "../turma";
import { CamposFicha } from "./CamposFicha";
import { Marca } from "./Moldura";

export const Arte = () => (
  <aside className="porta-arte" aria-hidden="true">
    <div className="pilha arte"><div className="cam c0"><b>Usuário</b></div><div className="cam c1"><b>Aplicativos</b></div><div className="cam c2"><b>Sistema operacional</b></div><div className="cam c4"><b>Hardware</b></div></div>
    <div className="porta-texto"><p>Aprenda testando cada ideia.</p>
      <ul><li><FlaskConical size={22} />Simuladores para praticar</li><li><NotebookPen size={22} />Anotações salvas na sua conta</li><li><Smartphone size={22} />Continue em qualquer aparelho</li></ul></div>
  </aside>
);

export type ModoEntrar = "entrar" | "cadastro" | "senha";
const TEXTO: Record<ModoEntrar, [string, string, string]> = {
  entrar: ["Entre na sua conta", "Entre para acessar as aulas.", "Entrar"],
  cadastro: ["Peça seu acesso", "Preencha seus dados. O professor confere e libera as aulas.", "Enviar cadastro"],
  senha: ["Crie uma nova senha", "Informe seu e-mail e enviaremos um link.", "Enviar link"],
};

export function Entrar({ modo }: { modo: ModoEntrar }) {
  const { fase } = useSessao();
  const [nome, setNome] = useState(""), [email, setEmail] = useState(""), [senha, setSenha] = useState(""), [ficha, setFicha] = useState(() => lerFicha({}));
  const [ver, setVer] = useState(false), [manter, setManter] = useState(true);
  const [erro, setErro] = useState(""), [ocupado, setOcupado] = useState(false), [enviado, setEnviado] = useState(false);
  const [titulo, sub, acao] = TEXTO[modo];
  useEffect(() => { document.title = `${titulo} | SalaHub`; setErro(""); setEnviado(false); setSenha(""); }, [modo, titulo]);

  const tentar = async (f: () => Promise<void>) => {
    setErro(""); setOcupado(true);
    try { await f(); } catch (e) { setErro(mensagem(e) ?? ""); } finally { setOcupado(false); }
  };
  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (modo === "cadastro" && !nome.trim()) return setErro("Informe seu nome.");
    if (modo === "cadastro" && !(ficha.matricula.trim() && ficha.turma.trim())) return setErro("Informe sua matrícula e sua turma.");
    if (modo === "cadastro" && senha.length < 8) return setErro("Use uma senha com pelo menos 8 caracteres.");
    void tentar(async () => {
      if (modo === "entrar") await conta.entrar(email, senha, manter);
      else if (modo === "cadastro") await conta.cadastrar(nome, email, senha, lerFicha({ ...ficha }));
      else { await conta.recuperar(email); setEnviado(true); }
    });
  };

  return (
    <div className="porta">
      <main className="porta-form">
        <header className="porta-topo"><Marca /></header>
        <div className={`porta-meio ${modo === "cadastro" ? "largo" : ""}`}>
          {modo !== "senha" && <nav className="porta-abas" aria-label="Acesso"><a href="#entrar" aria-current={modo === "entrar" ? "page" : undefined}>Entrar</a><a href="#cadastro" aria-current={modo === "cadastro" ? "page" : undefined}>Fazer cadastro</a></nav>}
          <h1>{titulo}</h1><p className="sub">{sub}</p>
          {fase === "falhou" && <div className="erro caiu" role="alert">Não foi possível carregar o login. Verifique a internet. <button className="vo" type="button" onClick={() => location.reload()}>Tentar de novo</button></div>}
          {demonstracao && <p className="demo">Prévia: com qualquer senha, <b>aluno@exemplo.com</b> entra e outros e-mails são barrados. O botão do Google entra como administrador.</p>}
          {modo !== "senha" && <><button className="google" type="button" disabled={ocupado} onClick={() => tentar(() => conta.entrarGoogle(manter))}>Continuar com o Google</button><p className="ou"><span>ou use seu e-mail</span></p></>}
          {enviado ? (
            <div className="aviso" role="status"><Check size={20} aria-hidden="true" /><p>Se houver uma conta com <b>{email.trim()}</b>, o link chega em alguns minutos. Confira também a caixa de spam.</p></div>
          ) : (
            <form onSubmit={enviar} className={modo === "cadastro" ? "em-duas" : ""}>
              {modo === "cadastro" && <label>Nome completo<input id="nome" name="name" autoComplete="name" required maxLength={80} value={nome} onChange={(e) => setNome(e.target.value)} /></label>}
              <label>E-mail<input id="email" name="email" type="email" autoComplete="email" required maxLength={120} value={email} onChange={(e) => setEmail(e.target.value)} /></label>
              {modo === "cadastro" && <CamposFicha ficha={ficha} mudar={setFicha} />}
              {modo !== "senha" && (
                <div className="campo"><label htmlFor="senha">{modo === "cadastro" ? "Crie uma senha" : "Senha"}</label>{modo === "entrar" ? <a href="#senha">Esqueci a senha</a> : <small id="regra">Pelo menos 8 caracteres</small>}
                  <span className="com-olho"><input id="senha" name="password" type={ver ? "text" : "password"} autoComplete={modo === "entrar" ? "current-password" : "new-password"} required maxLength={100} aria-describedby={modo === "cadastro" ? "regra" : undefined} value={senha} onChange={(e) => setSenha(e.target.value)} /><button type="button" className="ic" aria-label={ver ? "Ocultar a senha" : "Mostrar a senha"} onClick={() => setVer(!ver)}>{ver ? <EyeOff size={20} /> : <Eye size={20} />}</button></span></div>
              )}
              {modo === "entrar" && <label className="marcar"><input type="checkbox" checked={manter} onChange={(e) => setManter(e.target.checked)} /><span>Manter conectado neste aparelho</span></label>}
              {erro && <p className="erro" role="alert">{erro}</p>}
              <button className="bt" disabled={ocupado}>{ocupado ? "Aguarde" : acao}</button>
            </form>
          )}
          {erro && enviado && <p className="erro" role="alert">{erro}</p>}
          {modo === "senha" ? <p className="troca">Lembrou a senha? <a href="#entrar">Entrar</a></p> : <p className="miudo">Ao continuar, você concorda com a <a href="#privacidade">Política de Privacidade</a>.</p>}
        </div>
      </main>
      <Arte />
    </div>
  );
}
