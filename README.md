# SalaHub

Aulas web em etapas, com simulações e atividades. Feito com React, Vite, TypeScript e Tailwind.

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
| `npm test` | Testa a lógica dos simuladores |
| `npm run build` | Confere os tipos e gera o site em `dist/` |

## Estrutura

| Pasta | Conteúdo |
|---|---|
| `src/dados/` | Cronograma e textos da disciplina, conforme o plano de ensino |
| `src/aulas/` | Aulas com simulações próprias (`so01.tsx`, `so02.tsx`) e a aula padrão (`padrao.tsx`) |
| `src/simuladores/` | Simuladores e a lógica deles, com testes |
| `src/telas/` | Menu lateral, lista de aulas, tela da aula e cronômetro |
| `src/componentes/` | Peças usadas por várias aulas |
| `src/estado.ts` | Progresso, favoritas, anotações e tema, salvos só no navegador |
| `src/estilos/` | Cores (`index.css`), telas (`telas.css`) e conteúdo das aulas (`aulas.css`) |

## Criar uma aula com simulações

1. Crie `src/aulas/soNN.tsx` no formato de `so02.tsx`.
2. Registre a aula em `src/aulas/index.tsx`.

## Publicar

No Windows, `publicar.bat` envia as alterações. Cada envio para `main` publica o site pelo GitHub Actions. No repositório, em Settings, Pages, a opção Source deve estar em GitHub Actions.

## Atenção

O repositório é público. Não envie gabaritos, notas, dados de estudantes, PDFs de livros nem imagens sem licença de uso.
