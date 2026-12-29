# Design system do SalaHub

As cores e os pesos ficam em `src/estilos/index.css`. Nas telas, use sempre a variável, nunca o código da cor.

## Princípios

1. **Um destaque por tela.** Na lista, é a próxima aula. Na aula, é Avançar. O resto fica discreto.
2. **Cor tem função.** Azul é ação e seleção. Amarelo é o que está ativo agora. Verde e vermelho são acerto e erro.
3. **Hierarquia por tamanho e espaço antes do peso.** Se tudo está em negrito, nada se destaca.

## Cores

| Variável | Uso |
|---|---|
| `--pag`, `--lat`, `--bg` | Fundo da página, menu lateral e cartões |
| `--soft`, `--hov`, `--sel` | Blocos de apoio, mouse por cima e item selecionado |
| `--ink`, `--mut` | Texto principal e secundário |
| `--line`, `--bor` | Divisórias e contorno de campos |
| `--acc` | Links, ícones e números em destaque |
| `--btn`, `--btn2` | Botão principal e o mesmo botão com o mouse por cima |
| `--deep` | Painéis azuis com texto branco |
| `--gold` | Ativo agora, foco do teclado e favoritas |
| `--ok`, `--bad`, `--erro` | Acerto, erro e mensagem de erro |
| `--cat1` a `--cat4` | Categorias em diagramas e simuladores, com texto branco |

Cada variável já traz o valor do tema claro e o do escuro. Todo texto deve ter contraste de pelo menos 4,5:1.

## Tipografia

Source Sans 3 em toda a interface.

| Peso | Uso |
|---|---|
| 400 | Texto corrido, itens de lista e legendas |
| 500 (`--medio`) | Botões, rótulos, menus e nomes de aulas |
| 600 (`--forte`) | Títulos, termos em destaque e números |

## Botões

| Classe | Quando usar |
|---|---|
| `.bt` | A ação principal, uma por tela |
| `.vo` | Ações secundárias |
| `.ic` | Só ícone, sempre com `aria-label` |

## Atividades em sala

Cada modo de trabalho tem sempre a mesma cor no roteiro: individual (`--cat1`), dupla (`--cat2`), equipe (`--cat3`) e turma toda (`--cat4`). O nome do modo aparece escrito, para não depender só da cor.

## Posição do conteúdo nas aulas

Título, frase de apoio, botões e resultados ficam no centro. Listas, tabelas e textos longos ficam alinhados à esquerda dentro do bloco. Em telas grandes, `src/telas/ajuste.ts` diminui a etapa até caber na janela, sem deixar a letra menor que 14 px. O que ainda não couber rola entre o topo e o rodapé, sem ficar escondido.
