// Cada programa alterna trechos de CPU e de espera por E/S. Há uma CPU, e cada programa usa o seu dispositivo.
export type Tipo = "cpu" | "es";
export interface Programa { nome: string; trechos: [Tipo, number][] }
export interface Evento { tempo: number; programa: number; tipo: Tipo }

export function simular(programas: Programa[], alternar: boolean): Evento[] {
  const ev: Evento[] = [];
  let agora = 0;
  const anotar = (de: number, n: number, programa: number, tipo: Tipo) => { for (let j = 0; j < n; j++) ev.push({ tempo: de + j, programa, tipo }); };
  if (!alternar) {
    programas.forEach((p, i) => p.trechos.forEach(([tipo, n]) => { anotar(agora, n, i, tipo); agora += n; }));
    return ev;
  }
  const fila = programas.map((p, i) => ({ i, pronto: 0, resto: [...p.trechos] }));
  for (;;) {
    const f = fila.filter((x) => x.resto.length).sort((a, b) => a.pronto - b.pronto || a.i - b.i)[0];
    if (!f) return ev;
    agora = Math.max(agora, f.pronto);
    const [, n] = f.resto.shift()!;
    anotar(agora, n, f.i, "cpu");
    agora += n;
    f.pronto = agora;
    if (f.resto[0]?.[0] === "es") {
      const [, m] = f.resto.shift()!;
      anotar(agora, m, f.i, "es");
      f.pronto = agora + m;
    }
  }
}

export function resumir(ev: Evento[]) {
  const fim = Math.max(...ev.map((x) => x.tempo)) + 1, uso = ev.filter((x) => x.tipo === "cpu").length;
  return { fim, uso, pct: Math.round((uso / fim) * 100) };
}
