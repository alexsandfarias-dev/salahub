# Desenvolvimento do SalaHub

Notas técnicas para quem mexe no código. A apresentação do projeto está no [README](README.md).


Aulas web em etapas, com simulações e atividades. Feito com React, Vite, TypeScript e Tailwind. As contas e o progresso ficam no Firebase, sem servidor próprio.

## Usar no computador

Precisa do Node.js 22.12 ou mais novo. No Windows, basta abrir `abrir.bat`. Ou, no terminal:

```
npm install
npm run dev
```

Abra o endereço que aparecer no terminal, em geral http://localhost:5173/salahub/.

| Comando | O que faz |
|---|---|
| `npm run dev` | Abre o site em modo de desenvolvimento |
| `npm test` | Testa a lógica do progresso, da busca e dos simuladores |
| `npm run build` | Confere os tipos e gera o site em `dist/` |

## Estrutura

| Pasta | Conteúdo |
|---|---|
| `src/dados/` | Cronograma e textos da disciplina, conforme o plano de ensino |
| `src/aulas/` | Aulas com simulações próprias (`so01.tsx` a `so04.tsx`) e a aula padrão (`padrao.tsx`) |
| `src/simuladores/` | Simuladores e a lógica deles, com testes |
| `src/telas/` | Menu lateral, lista de aulas, tela da aula, login, perfil e privacidade |
| `src/conta/` | Login e banco de dados. A configuração do Firebase fica em `config.ts` |
| `src/dados/atividades.ts` | Perguntas da atividade obrigatória de cada aula, sem as respostas |
| `firestore.rules` | Regras do banco: cada pessoa só acessa a própria ficha |
| `src/componentes/` | Peças usadas por várias aulas. Em `recursos.tsx`: quadrinhos, carrossel, cartões, mapa mental e resumo narrado. Em `atividades.tsx`: roteiro, equipes, debate, perguntas sorteadas e entrega |
| `src/estado.ts` | Progresso, favoritas e anotações, salvos na conta |
| `src/estilos/` | Cores (`index.css`), telas (`telas.css` e `conta.css`) e conteúdo das aulas (`aulas.css`) |
| `DESIGN.md` | Cores, pesos de fonte e regras de uso |

## Criar uma aula com simulações

1. Crie `src/aulas/soNN.tsx` no formato de `so02.tsx`. Use `emPartes(aula, atividades, depois)`: cerca de 1h30 de aula e 1h30 de atividades em sala.
2. Registre a aula em `src/aulas/index.tsx`.

## Login obrigatório

Quem abre o site vê a tela de login. As aulas aparecem depois de entrar. Só entra quem está na lista da turma e confirmou o e-mail. O aluno preenche o formulário em `#cadastro`, confirma o e-mail e espera. O administrador envia o formulário e libera cada pessoa no Painel administrativo. A lista (coleção `turma`) e os cadastros (coleção `cadastros`) ficam no banco, nunca no repositório.

O e-mail do administrador aparece em dois lugares, que precisam ser iguais: `src/conta/config.ts` e `firestore.rules`. Quando as regras mudarem, publique-as no Firebase antes de publicar o site.

Isso controla o acesso às telas e ao banco, mas não protege segredos: o repositório e os arquivos do site são públicos.

## Atividade obrigatória

Cada aula termina com 10 perguntas. Com 6,0 ou mais, a próxima abre. A nota não conta para N1 e N2. O administrador pode abrir a aula seguinte à mão, só para quem perdeu a data ou não alcançou a nota (campo `ate` na coleção `turma`). O gabarito fica só no banco, na coleção `gabaritos` (documento com o número da aula, campo `r`, como `a-c-b-...`), e quem corrige são as regras do banco. Para criar a atividade de uma aula, escreva as perguntas em `src/dados/atividades.ts` e cadastre o gabarito no Firebase.

## Ligar o Firebase

Enquanto `src/conta/config.ts` estiver vazio, o site funciona sem login. Para ligar as contas:

1. Em https://console.firebase.google.com, crie um projeto.
2. Em Authentication, Método de login, ative **E-mail/senha** e **Google**.
3. Em Authentication, Configurações, Domínios autorizados, inclua `alexsandfarias-dev.github.io`.
4. Em Firestore Database, crie o banco em **modo de produção**. Na aba Regras, cole o conteúdo de `firestore.rules` e publique.
5. Em Configurações do projeto, Seus aplicativos, registre um app da Web e copie `apiKey`, `authDomain`, `projectId` e `appId` para `src/conta/config.ts`.

Esses quatro valores não são senhas e podem ficar no repositório. A chave de conta de serviço (arquivo `.json`) é secreta e nunca deve entrar aqui.

## Publicar

No Windows, `publicar.bat` envia as alterações. Cada envio para `main` publica o site pelo GitHub Actions. No repositório, em Settings, Pages, a opção Source deve estar em GitHub Actions.

## Atenção

O repositório é público. Não envie gabaritos, notas, dados de estudantes, PDFs de livros nem imagens sem licença de uso.
