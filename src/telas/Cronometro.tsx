import { Timer } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const mostra = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Contagem regressiva para as atividades em sala. */
export function Cronometro() {
  const [aberto, setAberto] = useState(false);
  const [fim, setFim] = useState<number | null>(null);
  const [agora, setAgora] = useState(() => Date.now());
  const raiz = useRef<HTMLDivElement>(null);
  const resta = fim === null ? null : Math.max(0, Math.ceil((fim - agora) / 1000));
  useEffect(() => {
    if (fim === null || resta === 0) return;
    const t = setInterval(() => setAgora(Date.now()), 250);
    return () => clearInterval(t);
  }, [fim, resta]);
  useEffect(() => {
    if (!aberto) return;
    const fora = (e: MouseEvent) => { if (!raiz.current?.contains(e.target as Node)) setAberto(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setAberto(false); };
    addEventListener("mousedown", fora); addEventListener("keydown", esc);
    return () => { removeEventListener("mousedown", fora); removeEventListener("keydown", esc); };
  }, [aberto]);
  const comecar = (min: number) => { const t = Date.now(); setAgora(t); setFim(t + min * 60000); setAberto(false); };
  return (
    <div className="pop-raiz" ref={raiz}>
      <button className={`ac ${resta === 0 ? "acabou" : resta !== null ? "ligado" : ""}`} aria-expanded={aberto} aria-label="Cronômetro" title="Cronômetro" onClick={() => setAberto(!aberto)}><Timer size={19} aria-hidden="true" /><span className={resta === null ? "txt" : "num-t"}>{resta === null ? "Cronômetro" : resta ? mostra(resta) : "Acabou"}</span></button>
      <span className="sr" role="status">{resta === 0 ? "O tempo acabou" : ""}</span>
      {aberto && <div className="pop"><p>Tempo da atividade</p><div className="mins">{[1, 5, 10, 15, 20, 30].map((m) => <button key={m} onClick={() => comecar(m)}>{m} min</button>)}</div>{resta !== null && <button className="parar" onClick={() => { setFim(null); setAberto(false); }}>Parar</button>}</div>}
    </div>
  );
}
