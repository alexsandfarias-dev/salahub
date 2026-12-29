// Para quem já entrou, mas ainda não pode ver as aulas: falta confirmar o e-mail ou o nome na lista.
import { LogOut, MailCheck, RotateCw, ShieldX } from "lucide-react";
import { useEffect, useState } from "react";
import { conta, mensagem, useSessao } from "../conta";
import { Arte } from "./Entrar";
import { Marca } from "./Moldura";

export function Espera() {
  const { fase, usuario } = useSessao(), confirmar = fase === "confirmar", Icone = confirmar ? MailCheck : ShieldX;
  const [aviso, setAviso] = useState<{ ok: boolean; texto: string } | null>(null), [ocupado, setOcupado] = useState(false);
  const titulo = confirmar ? "Confirme seu e-mail" : "Você ainda não está na lista da turma";
  useEffect(() => { document.title = `${titulo} | SalaHub`; }, [titulo]);
  const fazer = async (f: () => Promise<void>, texto: string) => {
    setOcupado(true); setAviso(null);
    try { await f(); setAviso({ ok: true, texto }); } catch (e) { setAviso({ ok: false, texto: mensagem(e) ?? "" }); } finally { setOcupado(false); }
  };
  return (
    <div className="porta">
      <main className="porta-form">
        <header className="porta-topo"><Marca /></header>
        <div className="porta-meio espera">
          <Icone size={48} strokeWidth={1.5} aria-hidden="true" />
          <h1>{titulo}</h1>
          {confirmar
            ? <p>Enviamos um link para <b>{usuario?.email}</b>. Abra o e-mail, clique no link e volte aqui. Confira também a caixa de spam.</p>
            : <><p>Você entrou como <b>{usuario?.email}</b>, mas só alunos cadastrados pelo professor podem ver as aulas.</p><p>Se você é da turma, peça ao professor para incluir este e-mail. Se informou outro, saia e entre com ele.</p></>}
          <button className="bt" disabled={ocupado} onClick={() => fazer(conta.atualizar, confirmar ? "Ainda não recebemos a confirmação. Clique no link do e-mail e tente de novo." : "Este e-mail ainda não está na lista.")}><RotateCw size={19} aria-hidden="true" />{ocupado ? "Aguarde" : confirmar ? "Já confirmei" : "Verificar de novo"}</button>
          <div className="linha">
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
