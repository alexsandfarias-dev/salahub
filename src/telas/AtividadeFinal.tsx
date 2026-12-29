// Última etapa de cada aula: dez perguntas valendo 10. Com 6,0 ou mais, a próxima aula abre.
import { ArrowRight, CircleCheck, Clock, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ESPERA, liberaEm, MINIMA, misturar, mostrar, passou } from "../atividade";
import { conta, mensagem, useAbertas, useSessao } from "../conta";
import { ATIVIDADES } from "../dados/atividades";
import { acoes, useEstado } from "../estado";
import type { Aula } from "../tipos";

// As respostas marcadas não se perdem se a pessoa voltar para rever uma etapa.
const rascunhos = new Map<string, Record<number, string>>();

export function AtividadeFinal({ aula, antes, titulos }: { aula: Aula; antes: number; titulos: string[] }) {
  const { usuario, papel, notas } = useSessao(), seguinte = useAbertas()(aula.n + 1), e = useEstado();
  const perguntas = ATIVIDADES[aula.n], nota = notas?.[aula.n], adm = papel === "administrador", chave = `${usuario?.uid}_${aula.n}`;
  const [marcadas, setMarcadas] = useState<Record<number, string>>(() => rascunhos.get(chave) ?? {});
  const [refazer, setRefazer] = useState(false), [ocupado, setOcupado] = useState(false), [erro, setErro] = useState(""), [agora, setAgora] = useState(() => Date.now());
  const ordem = useMemo(() => misturar((perguntas ?? []).map((q, i) => ({ i, o: misturar(q.o.map((_, j) => j)) }))), [perguntas, nota?.tentativas]);
  const ok = passou(nota), abre = liberaEm(nota), espera = nota && !ok && nota.nota >= 0 && agora < abre;
  const vistas = e.vistas[aula.n] ?? [], faltam = titulos.slice(0, antes).map((t, i) => ({ t, i })).filter((x) => !vistas.includes(x.i));

  const corrigir = async () => {
    setOcupado(true); setErro("");
    try { await conta.corrigir(aula.n); rascunhos.delete(chave); setMarcadas({}); setRefazer(false); } catch (x) { setErro(mensagem(x) ?? ""); } finally { setOcupado(false); }
  };
  // Se a página fechou entre o envio e a correção, pede a nota de novo.
  const semNota = nota?.nota === -1;
  useEffect(() => { if (semNota && !ocupado) void corrigir(); }, [semNota]);
  useEffect(() => { if (ok) acoes.visitar(aula.n, antes); }, [ok, aula.n, antes]);
  useEffect(() => { if (!espera) return; const t = setInterval(() => setAgora(Date.now()), 5000); return () => clearInterval(t); }, [espera]);

  if (!perguntas) return <><h2>Atividade em preparação</h2><p className="lead">O professor ainda vai publicar a atividade desta aula. A próxima abre depois dela.</p></>;
  if (!adm && !notas) return <h2>Carregando a atividade</h2>;
  if (semNota || ocupado) return <><h2>Corrigindo suas respostas</h2>{erro ? <><p className="erro" role="alert">{erro}</p><button className="bt mt-3" onClick={() => void corrigir()}>Tentar de novo</button></> : <p className="lead" role="status">Leva alguns segundos. Não feche esta página.</p>}</>;
  if (ok) return (
    <div className="resultado" role="status"><CircleCheck size={56} strokeWidth={1.5} aria-hidden="true" /><h2>Você concluiu esta aula</h2><p className="nota-g">{mostrar(nota!.melhor)}</p><p className="lead">A nota mínima é {mostrar(MINIMA)}. A próxima aula está aberta.</p><a className="bt" href={`#so-${aula.n + 1}`}>Próxima aula<ArrowRight size={19} aria-hidden="true" /></a></div>
  );
  if (nota && !refazer) return (
    <div className="resultado" role="status"><p className="nota-g baixa">{mostrar(nota.nota)}</p><h2>Ainda não foi desta vez</h2><p className="lead">{seguinte ? "O professor abriu a próxima aula para você, mas vale refazer esta atividade." : `Você precisa de ${mostrar(MINIMA)} para abrir a próxima aula.`} Reveja as etapas, principalmente o resumo e os cartões de estudo, e tente de novo.</p>
      {espera ? <p className="quando"><Clock size={20} aria-hidden="true" />Nova tentativa a partir das {new Date(abre + 59999).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</p> : <button className="bt" onClick={() => setRefazer(true)}><RotateCcw size={19} aria-hidden="true" />Tentar de novo</button>}</div>
  );
  if (!adm && faltam.length) return (
    <><h2>Falta pouco para a atividade</h2><p className="lead">{faltam.length === 1 ? "Veja antes a etapa que falta." : `Veja antes as ${faltam.length} etapas que faltam.`}</p><ul className="faltam">{faltam.map((x) => <li key={x.i}><a href={`#so-${aula.n}-${x.i + 1}`}>{x.i + 1}. {x.t}</a></li>)}</ul></>
  );

  const feitas = Object.keys(marcadas).length, total = perguntas.length;
  const marcar = (i: number, l: string) => { const m = { ...marcadas, [i]: l }; rascunhos.set(chave, m); setMarcadas(m); };
  const enviar = async () => {
    setOcupado(true); setErro("");
    try { await conta.responder(aula.n, perguntas.map((_, i) => marcadas[i]!), nota); } catch (x) { setErro(mensagem(x) ?? ""); setOcupado(false); return; }
    await corrigir();
  };
  return (
    <form onSubmit={(x) => { x.preventDefault(); if (!adm && feitas === total) void enviar(); }}>
      <h2>Atividade obrigatória</h2>
      <p className="lead">São {total} perguntas, cada uma vale 1,0. Com {mostrar(MINIMA)} ou mais, a próxima aula abre. Se não alcançar, você pode tentar de novo depois de {ESPERA} minutos. A nota não conta para a N1 nem para a N2.</p>
      {adm && <p className="nota">Você é o administrador: pode conferir as perguntas, mas não precisa responder. As aulas ficam todas abertas para você.</p>}
      {ordem.map(({ i, o }, k) => (
        <fieldset className="pergunta" key={i}><legend>{k + 1}. {perguntas[i]!.p}</legend>
          {o.map((j) => { const l = "abcd"[j]!; return <label key={j}><input type="radio" name={`q${i}`} checked={marcadas[i] === l} onChange={() => marcar(i, l)} /><span>{perguntas[i]!.o[j]}</span></label>; })}
        </fieldset>
      ))}
      {erro && <p className="erro" role="alert">{erro}</p>}
      {!adm && <div className="lin"><button className="bt" disabled={feitas < total}>Enviar respostas</button><p className="conta" aria-live="polite">{feitas < total ? `${feitas} de ${total} respondidas` : "Tudo respondido. Confira antes de enviar."}</p></div>}
    </form>
  );
}
