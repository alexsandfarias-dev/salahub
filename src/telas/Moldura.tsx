import { ArrowLeft } from "lucide-react";
import { useState, type ReactNode } from "react";

/** Página simples, sem o menu lateral: login e privacidade. */
export const Voltar = ({ para = "#aulas", children = "Voltar para as aulas" }: { para?: string; children?: ReactNode }) => <a className="volta" href={para}><ArrowLeft size={18} aria-hidden="true" />{children}</a>;

export const Marca = () => <a className="marca" href="#aulas"><img src={`${import.meta.env.BASE_URL}icone.svg`} alt="" width="34" height="34" /><span>Sala<b>Hub</b></span></a>;

/** Foto da conta Google ou as iniciais do nome. */
export function Avatar({ nome, foto, grande }: { nome: string; foto: string | null; grande?: boolean }) {
  const [falhou, setFalhou] = useState(false);
  const p = nome.trim().split(/\s+/).filter(Boolean), ini = ((p[0]?.[0] ?? "") + (p.length > 1 ? p.at(-1)![0] : "")).toUpperCase() || "?";
  return <span className={`avatar ${grande ? "grande" : ""}`} aria-hidden="true">{foto && !falhou ? <img src={foto} alt="" referrerPolicy="no-referrer" onError={() => setFalhou(true)} /> : ini}</span>;
}
