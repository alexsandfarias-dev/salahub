import { useEffect, useRef, useState } from "react";
import type { Aula, Etapa } from "../tipos";

interface Props { disciplina: string; aula: Aula; proxima?: Aula; etapas: Etapa[]; etapa: number }

export function TelaAula({ disciplina, aula, proxima, etapas, etapa }: Props) {
  const total = etapas.length, k = Math.min(total - 1, Math.max(0, etapa));
  const url = (i: number) => `#so-${aula.n}-${i + 1}`;
  const antes = k ? url(k - 1) : undefined;
  const depois = k < total - 1 ? url(k + 1) : proxima ? `#so-${proxima.n}` : "#so";
  const [foco, setFoco] = useState(false);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => { document.title = `Aula ${aula.n}: ${etapas[k].t} | SalaHub`; }, [aula, etapas, k]);

  // No celular o índice é uma faixa: mantém a etapa atual visível.
  useEffect(() => {
    const n = nav.current, c = n?.querySelector<HTMLElement>("[aria-current]");
    if (n && c) n.scrollLeft = c.offsetLeft - n.offsetLeft - 20;
  }, [aula, k]);

  // Setas do teclado e passador de slides.
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.altKey || e.metaKey || /INPUT|SELECT|TEXTAREA/.test((e.target as HTMLElement).tagName)) return;
      const ir = ["ArrowRight", "PageDown"].includes(e.key) ? depois : ["ArrowLeft", "PageUp"].includes(e.key) ? antes : undefined;
      if (ir) { e.preventDefault(); location.hash = ir; } else if (e.key === "Escape") setFoco(false);
    };
    addEventListener("keydown", tecla);
    return () => removeEventListener("keydown", tecla);
  }, [antes, depois]);

  // Modo aula: texto maior, sem menus e em tela cheia quando o navegador permite.
  useEffect(() => { document.body.classList.toggle("foco", foco); return () => document.body.classList.remove("foco"); }, [foco]);
  useEffect(() => {
    const saiu = () => { if (!document.fullscreenElement) setFoco(false); };
    document.addEventListener("fullscreenchange", saiu);
    return () => document.removeEventListener("fullscreenchange", saiu);
  }, []);
  const alternar = () => {
    if (!foco) document.documentElement.requestFullscreen?.().catch(() => {});
    else if (document.fullscreenElement) document.exitFullscreen();
    setFoco(!foco);
  };

  return (
    <div className="aula w">
      <div className="cab"><div><a href="#so">{disciplina}</a><p>Aula {aula.n}, {aula.data}: <b>{aula.titulo}</b></p></div><button id="foco" onClick={alternar}>{foco ? "Sair do modo aula" : "Modo aula"}</button></div>
      <div className="corpo">
        <nav ref={nav} aria-label="Etapas da aula">
          {etapas.map((e, i) => <a key={i} href={url(i)} className={i < k ? "ja" : ""} aria-current={i === k ? "step" : undefined}><i>{i + 1}</i><span>{e.t}</span></a>)}
        </nav>
        <section className="etapa" key={`${aula.n}-${k}`}>{etapas[k].corpo}</section>
      </div>
      <div className="pe">
        <a className="vo" href={antes} aria-disabled={antes ? undefined : true}>Voltar</a>
        <div className="pr"><span>Etapa {k + 1} de {total}</span><i><b style={{ width: `${((k + 1) / total) * 100}%` }} /></i></div>
        <a className="bt" href={depois}>{k < total - 1 ? "Avançar" : proxima ? "Próxima aula" : "Ver cronograma"}</a>
      </div>
    </div>
  );
}
