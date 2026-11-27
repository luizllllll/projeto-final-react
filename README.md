# PokéReact - Projeto Final

**Autor:** Luiz Felipe
**Disciplina:** Desenvolvimento de Interfaces Dinâmicas e Reativas
**Entrega atual:** Entregável 7 - Entrega parcial do projeto final (Semana 14)

O PokéReact é uma **Pokédex web** feita com React + Vite + React Router + Tailwind CSS. Ela consome dados reais da **[PokeAPI](https://pokeapi.co/)**: dá para navegar pela lista de Pokémon, buscar pelo nome ou número, ver os detalhes de cada um e alternar entre tema claro e escuro. Tudo funciona como SPA, sem recarregar a página.

## Como rodar

```bash
npm install
npm run dev
```

Para gerar a versão de produção: `npm run build`. O `vercel.json` já deixa o projeto pronto para deploy na Vercel como SPA.

## Escopo e planejamento

**Objetivo:** construir uma Pokédex completa aplicando os conteúdos da disciplina: componentização, Tailwind, estado, efeitos, rotas, consumo de API e Context API.

| Etapa | Status |
|---|---|
| Estrutura de pastas (`components`, `pages`, `services`, `contexts`, `hooks`) | ✅ Entregável 7 |
| React Router com Layout (Header, Footer e Outlet) e 3+ páginas no menu | ✅ Entregável 7 |
| Serviço de API (`services/api.js`) conectado à PokeAPI | ✅ Entregável 7 |
| Componentes base com Tailwind (Button, Card, Input, Badge, Alert...) | ✅ Entregável 7 |
| Tema claro/escuro com Context API e `localStorage` | ✅ Entregável 7 |
| Favoritos (Context + `localStorage`) | ⬜ Próxima entrega |
| Filtro por tipo e busca com sugestões | ⬜ Próxima entrega |
| Deploy na Vercel | ⬜ Entrega final |

## Páginas e rotas

| Rota | Página | Descrição |
|---|---|---|
| `/` | `Home` | Apresentação e o "Pokémon do dia", carregado da API |
| `/pokedex` | `Pokedex` | Lista paginada (`?pagina=2`) e campo de busca |
| `/pokemon/:id` | `Detalhes` | Detalhes do Pokémon. O `:id` aceita número ou nome |
| `/sobre` | `Sobre` | Objetivo, tecnologias e planejamento do projeto |
| `*` | `NaoEncontrado` | Página 404 |

Home, Pokédex e Sobre ficam no menu. O link da página atual fica destacado com `NavLink`.

## Estrutura de pastas

```
src/
├── components/            → peças de interface reutilizáveis (não sabem de rotas nem de API)
│   ├── Layout/            → Header + <Outlet /> + Footer
│   ├── Header/            → menu fixo e responsivo, com NavLink e botão de tema
│   ├── Footer/
│   ├── ThemeToggle/       → botão ☀️/🌙 que usa o ThemeContext
│   ├── Button/  Card/  Input/  Badge/  Alert/   → componentes base estilizados com Tailwind
│   ├── PokemonCard/       → card completo de um Pokémon
│   ├── Spinner/           → indicador de carregamento
│   └── EstadoVazio/       → tela amigável de "não encontrado"
├── pages/                 → uma tela por rota: monta a página juntando componentes e dados
│   ├── Home.jsx
│   ├── Pokedex.jsx
│   ├── Detalhes.jsx
│   ├── Sobre.jsx
│   └── NaoEncontrado.jsx
├── services/
│   └── api.js             → toda a comunicação com a PokeAPI (fetch, response.ok, formatação dos dados)
├── contexts/
│   ├── ThemeContext.js    → cria o contexto do tema
│   └── ThemeProvider.jsx  → guarda o tema, aplica a classe "dark" e salva no localStorage
├── hooks/
│   ├── useApi.js          → hook que chama o serviço e devolve dados, carregando, erro e naoEncontrado
│   └── useTheme.js        → atalho para ler o tema em qualquer componente
├── App.jsx                → ThemeProvider + BrowserRouter + rotas
├── main.jsx
└── index.css              → diretivas do Tailwind
```

## Partes do exercício

### Parte 1 - Estrutura de pastas e escopo

As pastas `components`, `pages`, `services`, `contexts` e `hooks` foram criadas, e cada uma tem uma responsabilidade (veja acima). O escopo e o planejamento estão na seção **Escopo e planejamento** e também na página `/sobre` do app.

### Parte 2 - Esqueleto do app

- **React Router:** o `App.jsx` usa `BrowserRouter`, `Routes` e `Route`. A rota pai usa o `Layout` (Header, Footer e `<Outlet />`), e as páginas são rotas filhas.
- **Páginas no menu:** Home, Pokédex e Sobre, além da rota dinâmica `/pokemon/:id` e da 404.
- **Serviço de API:** o `services/api.js` tem uma função base `requisitar()` com `fetch` e checagem de `response.ok`, além de `listarPokemons()` e `buscarPokemon()`, que devolvem os dados já organizados. O hook `useApi` chama essas funções dentro de um `useEffect`, com `AbortController` no cleanup, e trata os estados de carregando, erro e não encontrado.
- **Componentes base:** `Button` (variantes e tamanhos), `Card`, `Input` (com erro), `Badge` e `Alert`, todos estilizados com Tailwind e com versão para o tema escuro.

### Parte 3 - Context API: tema claro/escuro

- O `ThemeContext` é criado com `createContext`, e o `ThemeProvider` envolve o app inteiro no `App.jsx`.
- O Provider guarda o `tema` num `useState` e expõe `{ tema, alternarTema }`.
- Um `useEffect` aplica ou remove a classe `dark` no `<html>`, usando o `darkMode: 'class'` do Tailwind, e **salva a escolha no `localStorage`**.
- Ao abrir o site, o tema salvo é lido do `localStorage`. Se não houver nenhum, o app usa o tema do sistema operacional.
- O botão ☀️/🌙 do Header (`ThemeToggle`) usa o hook `useTheme()` e **não recebe nenhuma prop**: ele pega o tema direto do contexto.
- Os componentes usam classes como `bg-white dark:bg-gray-800`, então o app inteiro muda de tema de uma vez.

### Parte 4 - Reflexão abaixo.

## Reflexão

**Qual a importância de separar as páginas (`pages`) dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?**

Em projetos pequenos, colocar tudo num arquivo só até funciona. Mas conforme o projeto cresce, isso vira um problema: arquivos enormes, código repetido e qualquer mudança quebrando outra parte. Separar por responsabilidade resolve isso:

- **`components` (o "como mostrar"):** peças visuais genéricas, como `Button`, `Card` e `Input`, que não sabem de onde vêm os dados nem em qual página estão. Por isso são **reutilizáveis**: o mesmo `Card` aparece na Home, na página Sobre e na tela de "não encontrado". Se o visual do botão mudar, a alteração é feita num lugar só e vale para o app inteiro.
- **`pages` (o "o que mostrar nesta tela"):** cada página corresponde a uma rota e **monta a tela** juntando componentes e dados. Ao olhar a pasta `pages`, dá para entender rapidamente quais telas o app tem, como um índice do projeto.
- **`services` (o "de onde vêm os dados"):** toda a comunicação com a API fica isolada. As páginas não sabem a URL da PokeAPI nem como o `fetch` trata os erros. Elas só chamam `buscarPokemon(id)`. Isso traz várias vantagens:
  - se a API mudar de endereço ou de formato, **só o `api.js` é alterado**;
  - o tratamento de erros (`response.ok`, 404) é escrito **uma vez** e vale para todas as chamadas;
  - dá para trocar a fonte de dados (outra API, dados de teste) sem mexer na interface;
  - a lógica pode ser testada separada da tela.
- **`hooks` e `contexts`:** lógica com estado reaproveitável (`useApi`, `useTheme`) e dados globais (o tema), sem repetir código nem passar props por vários níveis (*prop drilling*).

**Resumindo**, essa separação aplica o princípio da **responsabilidade única**: cada arquivo tem um motivo para mudar. O resultado é um código **mais fácil de ler, de manter e de testar**. Também facilita **o trabalho em equipe**, porque uma pessoa mexe no visual enquanto outra mexe na API, sem conflitos. E permite que o projeto **cresça sem virar bagunça**: novas funcionalidades, como os favoritos das próximas entregas, entram como novas peças, sem reescrever o que já funciona.
