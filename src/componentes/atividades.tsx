// Peças da segunda parte da aula: roteiro, equipes, debate, perguntas sorteadas e entrega.
import { Check, Copy, Dices, Minus, Plus, type LucideIcon } from "lucide-react";
import { useState, type ReactNode } from "react";
import type { Etapa } from "../tipos";
import { Botoes, Lista } from "./pecas";

/** Separa a aula em partes, que aparecem no índice das etapas. */
export const emPartes = (aula: Etapa[], atividades: Etapa[], depois: Etapa[]): Etapa[] =>
  ([["Aula", aula], ["Atividades em sala", atividades], ["Para fechar e revisar", depois]] as const).flatMap(([parte, x]) => x.map((e) => ({ ...e, parte })));

export interface Tarefa { nome: string; modo: "Individual" | "Em dupla" | "Em equipe" | "Turma toda"; min: number; texto: string }
const COR = { Individual: "k1", "Em dupla": "k2", "Em equipe": "k3", "Turma toda": "k4" };
export const Roteiro = ({ tarefas }: { tarefas: Tarefa[] }) => (
  <>
    <h2>Agora é com vocês</h2>
    <p className="lead">A explicação terminou. Agora vocês usam o que viram, nesta ordem.</p>
    <ol className="roteiro">{tarefas.map((t) => <li key={t.nome}><b className="min">{t.min}<small>min</small></b><div><strong>{t.nome}</strong><p>{t.texto}</p></div><span className={`modo ${COR[t.modo]}`}>{t.modo}</span></li>)}</ol>
  </>
);

export interface Caso { icone: LucideIcon; titulo: string; texto: string; pontos: string[] }
/** Cada equipe abre o seu caso. Com mais equipes do que casos, eles se repetem. */
export function Equipes({ casos, pontos, entrega }: { casos: Caso[]; pontos: string; entrega: ReactNode[] }) {
  const [i, setI] = useState(0), c = casos[i], Icone = c.icone;
  return (
    <>
      <Botoes rotulo="Equipes" opcoes={casos.map((_, k) => `Equipe ${k + 1}`)} valor={i} aoMudar={setI} />
      <div className="caso" key={i} aria-live="polite"><span className="figura"><Icone aria-hidden="true" /></span><div><h3>{c.titulo}</h3><p>{c.texto}</p><p className="ex">{pontos}</p><Lista itens={c.pontos} /></div></div>
      <h3>O que a equipe apresenta</h3>
      <Lista ordem itens={entrega} />
    </>
  );
}

/** Tira uma pergunta por vez, sem repetir até acabarem. */
export function Sorteio({ perguntas }: { perguntas: string[] }) {
  const [saiu, setSaiu] = useState<number[]>([]), atual = saiu.at(-1), resta = perguntas.length - saiu.length;
  const sortear = () => {
    const base = resta ? saiu : [], livres = perguntas.map((_, i) => i).filter((i) => !base.includes(i));
    setSaiu([...base, livres[Math.floor(Math.random() * livres.length)]]);
  };
  return (
    <>
      <div className="sorteada" aria-live="polite">{atual === undefined ? <p>Quem responde escolhe o próximo colega.</p> : <p key={saiu.length}><b>{perguntas[atual]}</b></p>}</div>
      <div className="lin"><button className="bt" onClick={sortear}><Dices size={20} aria-hidden="true" />{atual === undefined ? "Sortear pergunta" : resta ? "Próxima pergunta" : "Começar de novo"}</button><p className="conta">{resta === perguntas.length ? `${resta} perguntas na caixa` : resta ? `${resta === 1 ? "Resta 1 pergunta" : `Restam ${resta} perguntas`}` : "Todas já saíram"}</p></div>
    </>
  );
}

const Contador = ({ rotulo, n, mudar }: { rotulo: string; n: number; mudar: (n: number) => void }) => (
  <div className="contador"><span>{rotulo}</span><button className="vo" aria-label={`Tirar um voto: ${rotulo}`} disabled={!n} onClick={() => mudar(n - 1)}><Minus size={18} /></button><b aria-live="polite">{n}</b><button className="vo" aria-label={`Somar um voto: ${rotulo}`} onClick={() => mudar(n + 1)}><Plus size={18} /></button></div>
);
/** Debate com votação antes e depois: o que conta é quantas pessoas mudaram de ideia. */
export function Debate({ tese, sim, nao, rodadas }: { tese: string; sim: string[]; nao: string[]; rodadas: string[] }) {
  const [v, setV] = useState([0, 0, 0, 0]), mudar = (k: number) => (n: number) => setV(v.map((x, i) => (i === k ? n : x)));
  const dif = v[2] - v[0], houve = v[0] + v[1] > 0 && v[2] + v[3] > 0;
  return (
    <>
      <p className="def">{tese}</p>
      <div className="dois"><div><h3>Grupo a favor</h3><p>Pensem em:</p><Lista itens={sim} /></div><div><h3>Grupo contra</h3><p>Pensem em:</p><Lista itens={nao} /></div></div>
      <div className="debate-b"><div><h3>Como vai funcionar</h3><Lista ordem itens={rodadas} /></div><div><div className="dois votos"><div><h3>Votos antes</h3><Contador rotulo="A favor" n={v[0]} mudar={mudar(0)} /><Contador rotulo="Contra" n={v[1]} mudar={mudar(1)} /></div><div><h3>Votos depois</h3><Contador rotulo="A favor" n={v[2]} mudar={mudar(2)} /><Contador rotulo="Contra" n={v[3]} mudar={mudar(3)} /></div></div>
      <p className="conta" aria-live="polite">{!houve ? "Votem antes de ouvir os argumentos e de novo no fim." : dif > 0 ? `O grupo a favor ganhou ${dif} ${dif === 1 ? "voto" : "votos"}.` : dif < 0 ? `O grupo a favor perdeu ${-dif} ${dif === -1 ? "voto" : "votos"}.` : "O total a favor não mudou. Alguém trocou de lado? Contem por quê."}</p></div></div>
    </>
  );
}

/** Questões para responder em sala e enviar pelo Google Sala de Aula. */
export function SalaDeAula({ aula, dica, questoes }: { aula: string; dica: string; questoes: string[] }) {
  const [fez, setFez] = useState("");
  const copiar = async () => {
    try { await navigator.clipboard.writeText(`${aula}\n\n${questoes.map((q, i) => `${i + 1}. ${q}\nResposta: `).join("\n\n")}`); setFez("Copiado"); }
    catch { setFez("Selecione o texto e copie"); }
    setTimeout(() => setFez(""), 2500);
  };
  return (
    <>
      <h2>Responda e envie pelo Google Sala de Aula</h2>
      <p className="lead">{dica}</p>
      <Lista ordem className="disc" itens={questoes} />
      <div className="lin mt-4"><button className="vo" onClick={copiar}>{fez === "Copiado" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}<span aria-live="polite">{fez || "Copiar as questões"}</span></button><p className="conta">Cole no documento da tarefa, responda e clique em Entregar.</p></div>
    </>
  );
}
