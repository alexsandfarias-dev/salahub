// Recursos visuais usados por várias aulas: quadrinhos, carrossel, cartões, mapa mental e resumo narrado.
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw, type LucideIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/** Personagem dos quadrinhos: um aparelho com rosto. "cor" vai de 1 a 4 (cat1 a cat4). */
export function Personagem({ icone: Icone, cor, boca = "feliz" }: { icone: LucideIcon; cor: 1 | 2 | 3 | 4; boca?: "feliz" | "fala" }) {
  return (
    <svg className="perso" viewBox="0 0 120 130" aria-hidden="true">
      <g style={{ stroke: `var(--cat${cor})` }} strokeWidth="7" strokeLinecap="round" fill="none"><path d="M42 112v12M78 112v12M14 72 5 58M106 72l9-14" /></g>
      <rect x="14" y="14" width="92" height="98" rx="22" style={{ fill: `var(--cat${cor})` }} />
      <g className="olhos"><circle cx="44" cy="44" r="9" fill="#fff" /><circle cx="76" cy="44" r="9" fill="#fff" /><circle cx="46" cy="45" r="4" fill="#161b2a" /><circle cx="78" cy="45" r="4" fill="#161b2a" /></g>
      {boca === "fala" ? <ellipse cx="60" cy="64" rx="8" ry="6" fill="#161b2a" /> : <path d="M50 61q10 9 20 0" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />}
      <Icone x={46} y={77} width={28} height={28} color="#fff" />
    </svg>
  );
}

export interface Quadro { figura: ReactNode; fala: string; legenda: string }
/** História em quadros, revelados um a um. */
export function Quadrinhos({ quadros }: { quadros: Quadro[] }) {
  const [n, setN] = useState(1);
  const fim = n === quadros.length;
  return (
    <>
      <ol className="hq">{quadros.map((q, i) => <li key={i} className={i < n ? "" : "oculto"} aria-hidden={i >= n}>{i < n && <><p className="fala">{q.fala}</p>{q.figura}<p className="leg">{q.legenda}</p></>}</li>)}</ol>
      <button className="bt" onClick={() => setN(fim ? 1 : n + 1)}>{fim ? "Ler de novo" : "Próximo quadro"}</button>
    </>
  );
}

export interface Lamina { icone: LucideIcon; titulo: string; corpo: ReactNode }
export function Carrossel({ rotulo, laminas }: { rotulo: string; laminas: Lamina[] }) {
  const [i, setI] = useState(0), { icone: Icone, titulo, corpo } = laminas[i];
  return (
    <section className="carro" aria-roledescription="carrossel" aria-label={rotulo}>
      <div className="lamina" key={i} aria-live="polite"><span className="figura"><Icone aria-hidden="true" /></span><div><h3>{titulo}</h3>{corpo}</div></div>
      <div className="carro-pe">
        <button className="vo" disabled={!i} aria-label="Anterior" onClick={() => setI(i - 1)}><ArrowLeft size={19} /></button>
        <div className="pontos">{laminas.map((l, k) => <button key={k} aria-label={`${k + 1}: ${l.titulo}`} aria-current={k === i} onClick={() => setI(k)} />)}</div>
        <button className="vo" disabled={i === laminas.length - 1} aria-label="Próximo" onClick={() => setI(i + 1)}><ArrowRight size={19} /></button>
      </div>
    </section>
  );
}

/** Cartões de estudo. Quem marca "Rever" encontra o cartão de novo no fim da fila. */
export function Cartoes({ cartoes }: { cartoes: [frente: string, verso: string][] }) {
  const todos = () => cartoes.map((_, i) => i);
  const [fila, setFila] = useState(todos), [virado, setVirado] = useState(false);
  const seguir = (sei: boolean) => { setVirado(false); setFila(sei ? fila.slice(1) : [...fila.slice(1), fila[0]]); };
  if (!fila.length) return <div className="nota" role="status"><h3>Você passou por todos os {cartoes.length} cartões.</h3><button className="bt mt-3.5" onClick={() => setFila(todos())}><RotateCcw size={18} aria-hidden="true" />Recomeçar</button></div>;
  const [frente, verso] = cartoes[fila[0]];
  return (
    <div className="cartoes-est">
      <button className={`flip ${virado ? "virado" : ""}`} onClick={() => setVirado(!virado)} aria-label={virado ? `${frente}: ${verso}` : `${frente}. Clique para ver a resposta.`}>
        <span className="frente" aria-hidden="true"><b>{frente}</b><small>Explique em voz alta e clique para virar</small></span>
        <span className="verso" aria-hidden="true">{verso}</span>
      </button>
      <div className="lin"><button className="vo" disabled={!virado} onClick={() => seguir(false)}>Rever depois</button><button className="bt" disabled={!virado} onClick={() => seguir(true)}>Já sei</button><p className="conta" aria-live="polite">{fila.length === 1 ? "Falta 1 cartão" : `Faltam ${fila.length} cartões`}</p></div>
    </div>
  );
}

export interface Ramo { nome: string; folhas: string[] }
/** Mapa com quatro ramos. As folhas ficam escondidas para a pessoa tentar lembrar antes. */
export function MapaMental({ centro, ramos }: { centro: string; ramos: [Ramo, Ramo, Ramo, Ramo] }) {
  const [abertos, setAbertos] = useState<number[]>([]);
  const tudo = abertos.length === ramos.length;
  return (
    <>
      <div className="mapa">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{["M50 50C42 50 46 25 36 25", "M50 50C58 50 54 25 64 25", "M50 50C42 50 46 75 36 75", "M50 50C58 50 54 75 64 75"].map((d, i) => <path key={d} d={d} style={{ stroke: `var(--cat${i + 1})` }} />)}</svg>
        <strong className="centro">{centro}</strong>
        {ramos.map((r, i) => {
          const on = abertos.includes(i);
          return <div key={r.nome} className={`ramo r${i + 1}`}><button aria-expanded={on} onClick={() => setAbertos(on ? abertos.filter((x) => x !== i) : [...abertos, i])}>{r.nome}</button>{on ? <ul>{r.folhas.map((f) => <li key={f}>{f}</li>)}</ul> : <p>{r.folhas.length} ideias para lembrar</p>}</div>;
        })}
      </div>
      <button className="vo" onClick={() => setAbertos(tudo ? [] : ramos.map((_, i) => i))}>{tudo ? "Esconder tudo" : "Mostrar tudo"}</button>
    </>
  );
}

export interface Cena { titulo: string; figura: ReactNode; fala: string }
const temVoz = () => "speechSynthesis" in window;
const vozBrasileira = () => { const v = speechSynthesis.getVoices().filter((x) => /^pt[-_]BR/i.test(x.lang)); return v.find((x) => /natural|google/i.test(x.name)) ?? v[0]; };

/** Resumo em cenas, narrado pela voz do próprio navegador, com o texto sempre na tela. */
export function ResumoNarrado({ cenas }: { cenas: Cena[] }) {
  const [i, setI] = useState(0), [tocando, setTocando] = useState(false), [muda, setMuda] = useState(false);
  const vez = useRef(0);
  const parar = useCallback(() => { vez.current++; if (temVoz()) speechSynthesis.cancel(); }, []);
  useEffect(() => { if (temVoz()) speechSynthesis.getVoices(); return parar; }, [parar]);
  useEffect(() => {
    if (!tocando) return;
    const minha = ++vez.current, frases = cenas[i].fala.split(/(?<=[.!?])\s+/), voz = temVoz() ? vozBrasileira() : undefined;
    const proxima = () => { if (minha !== vez.current) return; if (i < cenas.length - 1) setI(i + 1); else setTocando(false); };
    setMuda(!voz);
    if (!voz) { const t = setTimeout(proxima, 1500 + cenas[i].fala.length * 62); return () => clearTimeout(t); }
    // Uma frase por vez: falas longas são cortadas por alguns navegadores.
    const falar = (k: number) => {
      if (minha !== vez.current) return;
      if (k === frases.length) { proxima(); return; }
      const u = new SpeechSynthesisUtterance(frases[k]);
      u.voice = voz; u.lang = "pt-BR"; u.onend = () => falar(k + 1); u.onerror = () => { if (minha === vez.current) setTocando(false); };
      speechSynthesis.speak(u);
    };
    speechSynthesis.cancel(); falar(0);
    return parar;
  }, [tocando, i, cenas, parar]);
  const c = cenas[i], fim = !tocando && i === cenas.length - 1;
  return (
    <section className="filme" aria-label="Resumo narrado">
      <div className={`cena ${tocando ? "viva" : ""}`} key={i}><div className="cena-fig">{c.figura}</div><h3>{c.titulo}</h3><p>{c.fala}</p></div>
      <div className="carro-pe">
        <button className="bt" onClick={() => { if (tocando) { setTocando(false); return; } if (fim) setI(0); setTocando(true); }}>{tocando ? <Pause size={19} aria-hidden="true" /> : <Play size={19} aria-hidden="true" />}{tocando ? "Pausar" : fim ? "Ouvir de novo" : "Ouvir o resumo"}</button>
        <div className="pontos">{cenas.map((x, k) => <button key={k} aria-label={`Cena ${k + 1}: ${x.titulo}`} aria-current={k === i} onClick={() => setI(k)} />)}</div>
        <span>{i + 1} de {cenas.length}</span>
      </div>
      {muda && <p className="refs">Este navegador não tem voz em português do Brasil. As cenas avançam sem som.</p>}
    </section>
  );
}

/** Figuras lado a lado em uma cena do resumo narrado. */
export const Elenco = (...x: ReactNode[]) => <>{x.map((y, i) => <span key={i} className="contents">{y}</span>)}</>;
