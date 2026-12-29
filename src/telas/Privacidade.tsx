import { useEffect } from "react";
import { useSessao } from "../conta";
import { responsavel } from "../conta/config";
import { Marca, Voltar } from "./Moldura";

export function Privacidade() {
  const { fase } = useSessao();
  useEffect(() => { document.title = "Política de Privacidade | SalaHub"; }, []);
  return (
    <main className="texto">
      <Marca />
      <h1>Política de Privacidade</h1>
      <p className="sub">Atualizada em 28 de dezembro de 2026</p>
      <p>O SalaHub reúne aulas para acompanhar, testar e rever. Para usar, é preciso ter uma conta. Guardamos só o necessário para ela funcionar.</p>
      <h2>O que guardamos</h2>
      <ul><li><b>Da conta:</b> nome, e-mail e, se você entrar com o Google, a foto do perfil. A senha fica com o serviço de login do Google Firebase, e nós não temos acesso a ela.</li><li><b>Da turma:</b> nome e e-mail que o professor cadastra para liberar o acesso.</li><li><b>Do acesso:</b> se o e-mail foi confirmado e a data do último acesso.</li><li><b>Das atividades:</b> respostas, notas, número de tentativas e data da última.</li><li><b>Do uso:</b> etapas vistas, última etapa aberta, aulas favoritas e anotações.</li><li><b>De estudante:</b> matrícula, curso, turma e turno.</li></ul>
      <h2>Para que usamos</h2>
      <p>Para liberar o acesso só aos alunos da turma e manter seu progresso e suas anotações em qualquer aparelho. Não vendemos dados, não mostramos anúncios e não usamos seu tempo de uso para registrar presença. A nota das atividades serve para abrir a próxima aula.</p>
      <h2>Quem tem acesso</h2>
      <p>O administrador vê seu nome, seu e-mail, seus dados de estudante, suas notas nas atividades, a situação do cadastro e o último acesso. Os outros alunos não veem nada seu. Ele também tem acesso técnico ao banco no Firebase, inclusive às anotações, por isso não escreva nelas informações íntimas ou senhas.</p>
      <p>Os dados ficam no Firebase, do Google, que pode processá-los em outros países. O site é hospedado no GitHub Pages.</p>
      <h2>Por quanto tempo</h2>
      <p>Enquanto a conta existir. Ao excluir a conta, os dados são apagados do banco. O nome e o e-mail na lista da turma ficam até o professor retirar. Cópias técnicas do Google podem levar mais tempo para sair dos sistemas dele.</p>
      <h2>Seus direitos</h2>
      <p>No seu perfil, você pode ver, corrigir e baixar seus dados e excluir a conta. Para outros pedidos previstos na LGPD, escreva para <a href={`mailto:${responsavel.email}`}>{responsavel.email}</a>.</p>
      <h2>Responsável</h2>
      <p>{responsavel.nome} responde pelos dados pessoais tratados no SalaHub.</p>
      {fase === "dentro" ? <Voltar /> : <Voltar para="#entrar">Voltar para o login</Voltar>}
    </main>
  );
}
