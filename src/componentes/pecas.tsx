// Peças usadas por várias aulas.
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

export interface Opcao { rotulo: ReactNode; className?: string; style?: CSSProperties }

/** Botões em que um fica marcado por vez. */
export function Botoes({ rotulo, opcoes, valor, aoMudar, className = "alt" }: { rotulo: string; opcoes: (string | Opcao)[]; valor: number; aoMudar: (i: number) => void; className?: string }) {
  return (
    <div className={className} role="group" aria-label={rotulo}>
      {opcoes.map((o, i) => {
        const x = typeof o === "string" ? { rotulo: o } : o;
        return <button key={i} className={x.className} style={x.style} aria-pressed={i === valor} onClick={() => aoMudar(i)}>{x.rotulo}</button>;
      })}
    </div>
  );
}

export const Nota = ({ titulo, children, ex }: { titulo?: ReactNode; children?: ReactNode; ex?: ReactNode }) => (
  <div className="nota" aria-live="polite">{titulo && <h3>{titulo}</h3>}{children}{ex && <p className="ex">{ex}</p>}</div>
);

/** Clicar em um item e ler a explicação ao lado ou abaixo. */
export function Explorar({ rotulo, itens, className, inicial = 0, duo }: { rotulo: string; itens: { botao: string | Opcao; nota: ReactNode }[]; className?: string; inicial?: number; duo?: string }) {
  const [i, setI] = useState(inicial);
  const partes = <><Botoes rotulo={rotulo} className={className} opcoes={itens.map((x) => x.botao)} valor={i} aoMudar={setI} />{itens[i].nota}</>;
  return duo ? <div className={duo}>{partes}</div> : partes;
}

export interface Questao { p: string; o?: string[]; r: number; c: string }

/** Perguntas com correção na hora. "opcoes" vale para as questões que não trazem as suas. */
export function Questoes({ itens, opcoes = [], convite }: { itens: Questao[]; opcoes?: string[]; convite: string }) {
  const [cliques, setCliques] = useState<number[][]>(() => itens.map(() => []));
  const certas = cliques.filter((c, i) => c.includes(itens[i].r)).length;
  return (
    <>
      <p className="placar lead" aria-live="polite">{certas ? `${certas} de ${itens.length} respondidas corretamente` : convite}</p>
      <div className="questoes">
      {itens.map((q, i) => {
        const c = cliques[i], ok = c.includes(q.r);
        return (
          <fieldset className="qz" key={i}><legend>{q.p}</legend>
            <div className="ops">{(q.o ?? opcoes).map((o, j) => <button key={j} disabled={ok} className={!c.includes(j) ? "" : j === q.r ? "certo" : "erro"} onClick={() => setCliques(cliques.map((x, n) => (n === i ? [...x, j] : x)))}>{o}</button>)}</div>
            <p className="fb" aria-live="polite">{ok ? q.c : c.length ? "Ainda não. Tente outra opção." : ""}</p>
          </fieldset>
        );
      })}
      </div>
    </>
  );
}

/** Animação passo a passo dos simuladores. "passo" vale -1 antes de começar. */
export function usePassos(total: number, ms: number, pausaFinal = 700) {
  const [passo, setPasso] = useState(-1);
  const [estado, setEstado] = useState<"parado" | "rodando" | "fim">("parado");
  useEffect(() => {
    if (estado !== "rodando") return;
    const ultimo = passo >= total - 1;
    const t = setTimeout(() => (ultimo ? setEstado("fim") : setPasso(passo + 1)), ultimo ? pausaFinal : ms);
    return () => clearTimeout(t);
  }, [estado, passo, total, ms, pausaFinal]);
  return { passo, estado, iniciar: () => { setPasso(0); setEstado("rodando"); }, zerar: () => { setPasso(-1); setEstado("parado"); } };
}

export const Rodar = ({ sim, texto }: { sim: ReturnType<typeof usePassos>; texto: ReactNode }) => (
  <div className="lin"><button className="bt" disabled={sim.estado === "rodando"} onClick={sim.iniciar}>{sim.estado === "fim" ? "Repetir" : "Iniciar"}</button><p className="conta" aria-live="polite">{texto}</p></div>
);

export const Lista = ({ itens, ordem, className }: { itens: ReactNode[]; ordem?: boolean; className?: string }) => {
  const T = ordem ? "ol" : "ul";
  return <T className={className}>{itens.map((x, i) => <li key={i}>{x}</li>)}</T>;
};

export const LinkLivro = ({ url }: { url: string }) => <a href={url} target="_blank" rel="noopener">Abrir a página do livro, gratuito</a>;
