// Faz a etapa caber na tela: diminui aos poucos, só até onde o texto continua fácil de ler.
import { useLayoutEffect, type RefObject } from "react";

/** Menor tamanho do texto, em pixels. Etapas longas, como a atividade, ficam no tamanho normal e rolam. */
const LETRA = 14;

export function useAjuste(palco: RefObject<HTMLElement | null>, chave: unknown) {
  useLayoutEffect(() => {
    const p = palco.current, e = p?.firstElementChild as HTMLElement | null;
    if (!p || !e) return;
    p.scrollTop = 0;
    const larga = matchMedia("(min-width: 901px) and (min-height: 480px)");
    let atual = 1, quadro = 0;
    const por = (z: number) => { atual = z; e.style.setProperty("--z", String(z)); };
    const cabe = () => p.scrollHeight <= p.clientHeight + 1;
    /** "teto": enquanto a pessoa mexe na etapa, o tamanho só diminui, para nada pular na tela. */
    const ajustar = (teto: number) => {
      if (!larga.matches) { por(1); return; }
      por(teto);
      if (cabe()) return;
      const menor = Math.min(teto, Math.max(0.6, LETRA / parseFloat(getComputedStyle(e).fontSize)));
      por(menor);
      if (!cabe()) { if (p.scrollHeight > p.clientHeight * 1.25) por(teto); return; }
      let a = menor, b = teto;
      for (let i = 0; i < 6; i++) { por((a + b) / 2); if (cabe()) a = atual; else b = atual; }
      por(a);
    };
    ajustar(1);
    const tela = new ResizeObserver(() => ajustar(1)), conteudo = new ResizeObserver(() => { cancelAnimationFrame(quadro); quadro = requestAnimationFrame(() => { if (!cabe()) ajustar(atual); }); });
    tela.observe(p); conteudo.observe(e);
    void document.fonts.ready.then(() => { if (e.isConnected) ajustar(1); });
    return () => { tela.disconnect(); conteudo.disconnect(); cancelAnimationFrame(quadro); };
  }, [palco, chave]);
}
