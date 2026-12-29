import { CURSOS, TURNOS, type Ficha } from "../turma";

/** Matrícula, turma, curso e turno. Usado no cadastro, no pedido de acesso e no perfil. */
export function CamposFicha({ ficha, mudar, desligado }: { ficha: Ficha; mudar: (f: Ficha) => void; desligado?: boolean }) {
  const por = (k: keyof Ficha) => (e: { target: { value: string } }) => mudar({ ...ficha, [k]: e.target.value });
  const lista = (k: "curso" | "turno", rotulo: string, itens: string[]) => <label>{rotulo}<select name={k} required disabled={desligado} value={ficha[k]} onChange={por(k)}><option value="" disabled>Escolha</option>{[...itens, ...(ficha[k] && !itens.includes(ficha[k]) ? [ficha[k]] : [])].map((x) => <option key={x}>{x}</option>)}</select></label>;
  return (
    <>
      <label>Matrícula<input name="matricula" required disabled={desligado} maxLength={30} autoComplete="off" value={ficha.matricula} onChange={por("matricula")} /></label>
      <label>Turma<input name="turma" required disabled={desligado} maxLength={40} autoComplete="off" value={ficha.turma} onChange={por("turma")} /></label>
      {lista("curso", "Curso", CURSOS)}
      {lista("turno", "Turno", TURNOS)}
    </>
  );
}
