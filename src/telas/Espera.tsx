// Para quem já entrou, mas ainda não pode ver as aulas: falta confirmar o e-mail, enviar os dados ou ser liberado pelo professor.
import { ClipboardList, Hourglass, LogOut, MailCheck, RotateCw } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { conta, mensagem, useFicha, useSessao } from "../conta";
import { completa, lerFicha, resumo } from "../turma";
import { CamposFicha } from "./CamposFicha";
import { Arte } from "./Entrar";
import { Abertura, Marca } from "./Moldura";

export function Espera() {
  const { fase, usuario } = useSessao(), confirmar = fase === "confirmar";
  // Quem entrou com o Google sem passar pelo formulário informa os dados aqui.
  const guardada = useFicha(confirmar ? undefined : usuario?.uid), [corrige, setCorrige] = useState(false);
  const pedir = !confirmar && (corrige || (!!guardada && !completa(guardada))), Icone = confirmar ? MailCheck : pedir ? ClipboardList : Hourglass;
  const [nome, setNome] = useState(usuario?.nome ?? ""), [ficha, setFicha] = useState(() => lerFicha({}));
  useEffect(() => { if (guardada) setFicha(guardada); }, [guardada]);
  useEffect(() => { setNome(usuario?.nome ?? ""); }, [usuario?.nome]);
  const [aviso, setAviso] = useState<{ ok: boolean; texto: string } | null>(null), [ocupado, setOcupado] = useState(false);
  const titulo = confirmar ? "Confirme seu e-mail" : pedir ? "Peça seu acesso" : "Aguarde a liberação";
  useEffect(() => { document.title = `${titulo} | SalaHub`; }, [titulo]);
  const fazer = async (f: () => Promise<void>, texto: string) => {
    setOcupado(true); setAviso(null);
    try { await f(); setAviso({ ok: true, texto }); } catch (e) { setAviso({ ok: false, texto: mensagem(e) ?? "" }); } finally { setOcupado(false); }
  };
  const enviar = (e: FormEvent) => {
    e.preventDefault();
    const f = lerFicha({ ...ficha });
    if (!nome.trim() || !completa(f)) return setAviso({ ok: false, texto: "Preencha todos os campos." });
    void fazer(async () => { await conta.completar(nome, f); setCorrige(false); }, "Cadastro enviado ao professor.");
  };
  if (!confirmar && guardada === undefined) return <Abertura />;
  return (
    <div className="porta">
      <main className="porta-form">
        <header className="porta-topo"><Marca /></header>
        <div className={`porta-meio espera ${pedir ? "largo" : ""}`}>
          <Icone size={48} strokeWidth={1.5} aria-hidden="true" />
          <h1>{titulo}</h1>
          {confirmar ? <p>Enviamos um link para <b>{usuario?.email}</b>. Abra o e-mail, clique no link e volte aqui. Confira também a caixa de spam.</p>
            : pedir ? <p>Você entrou como <b>{usuario?.email}</b>. Informe seus dados para o professor liberar as aulas.</p>
            : <><p>Seu cadastro chegou ao professor. Assim que ele liberar, as aulas abrem aqui sozinhas.</p><p className="ident"><b>{usuario?.nome}</b><br />{usuario?.email}{guardada && <><br />{resumo(guardada)}</>}</p></>}
          {pedir && <form onSubmit={enviar} className="em-duas">
            <label className="inteiro">Nome completo<input autoComplete="name" required maxLength={80} value={nome} onChange={(e) => setNome(e.target.value)} /></label>
            <CamposFicha ficha={ficha} mudar={setFicha} />
            <button className="bt inteiro" disabled={ocupado}>{ocupado ? "Aguarde" : "Enviar cadastro"}</button>
          </form>}
          {!pedir && <button className="bt" disabled={ocupado} onClick={() => fazer(conta.atualizar, confirmar ? "Ainda não recebemos a confirmação. Clique no link do e-mail e tente de novo." : "O professor ainda não liberou.")}><RotateCw size={19} aria-hidden="true" />{ocupado ? "Aguarde" : confirmar ? "Já confirmei" : "Verificar agora"}</button>}
          <div className="linha">
            {!confirmar && !pedir && <button className="vo" onClick={() => { setAviso(null); setCorrige(true); }}>Corrigir meus dados</button>}
            {confirmar && <button className="vo" disabled={ocupado} onClick={() => fazer(conta.reenviar, "Enviamos outro link.")}>Enviar outro link</button>}
            <button className="vo" disabled={ocupado} onClick={() => void conta.sair()}><LogOut size={18} aria-hidden="true" />Sair</button>
          </div>
          {aviso?.texto && <p className={aviso.ok ? "certo-t" : "erro"} role="status">{aviso.texto}</p>}
          <p className="miudo"><a href="#privacidade">Política de Privacidade</a></p>
        </div>
      </main>
      <Arte />
    </div>
  );
}
