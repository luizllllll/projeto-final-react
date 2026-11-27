# ⚪ PokéReact

> Uma Pokédex web rápida e responsiva, feita com React, React Router e Tailwind CSS, com dados ao vivo da [PokeAPI](https://pokeapi.co/).

### 🔗 **Acesse online: https://projeto-final-react-orcin.vercel.app**

📦 Repositório: https://github.com/luizllllll/projeto-final-react

**Autor:** Luiz Felipe
**Disciplina:** Desenvolvimento de Interfaces Dinâmicas e Reativas - Projeto Final (Entregáveis 7 e 8)

---

## 📸 Prints de tela

### Desktop

| Home | Pokédex |
|---|---|
| ![Página inicial do PokéReact no desktop](docs/prints/desktop-home.png) | ![Lista da Pokédex no desktop](docs/prints/desktop-pokedex.png) |

| Detalhes | Tema escuro |
|---|---|
| ![Detalhes do Pikachu no desktop](docs/prints/desktop-detalhes.png) | ![Detalhes do Charizard no tema escuro](docs/prints/desktop-tema-escuro.png) |

### Mobile

![Home, Pokédex e Detalhes em tela de celular](docs/prints/mobile.png)

---

## 📖 Sobre o projeto

O **PokéReact** é uma Pokédex que roda no navegador como **SPA (Single Page Application)**: a troca de páginas é instantânea e o navegador não recarrega. Os dados de mais de mil Pokémon vêm em tempo real da PokeAPI.

O projeto fecha a disciplina e junta tudo o que foi estudado: componentização, Tailwind, estado, efeitos, lifting state up, rotas, consumo de API, Context API e deploy. Ele também encerra a sequência das atividades da disciplina, todas com o tema Pokémon ([veja abaixo](#-trilha-da-disciplina)).

## ✨ Funcionalidades

- 🏠 **Home** com o "Pokémon do dia", carregado da API
- 📚 **Pokédex paginada** (24 por página, com a página na URL: `/pokedex?pagina=2`)
- 🔎 **Busca** por nome ou número
- 📊 **Página de detalhes** com imagem oficial, tipos coloridos, altura, peso e barras de status, além de botões para o Pokémon anterior e o próximo
- ❤️ **Favoritos**: salve seus Pokémon preferidos. A lista fica guardada no navegador (`localStorage`)
- 🌙 **Tema claro/escuro**: a escolha também fica salva. Na primeira visita, o app segue o tema do sistema
- ⏳ **Estados de carregamento, erro e "não encontrado"** em todas as chamadas à API
- 📱 **Layout responsivo**: no celular, o menu vira um botão ☰
- 🧭 **Página 404** para endereços inexistentes

## 🧰 Tecnologias utilizadas

| Tecnologia | Para quê |
|---|---|
| [React 19](https://react.dev/) | Interface em componentes |
| [Vite](https://vite.dev/) | Ambiente de desenvolvimento e build |
| [React Router](https://reactrouter.com/) | Rotas da SPA (`BrowserRouter`, `Routes`, `NavLink`, `Outlet`, `useParams`) |
| [Tailwind CSS](https://tailwindcss.com/) | Estilização, responsividade e tema escuro (`darkMode: 'class'`) |
| Context API | Estado global do tema e dos favoritos |
| [PokeAPI](https://pokeapi.co/) | API pública com os dados dos Pokémon |
| [clsx](https://github.com/lukeed/clsx) | Montagem de classes dinâmicas |
| ESLint + oxlint | Análise de qualidade do código |
| [Vercel](https://vercel.com/) | Hospedagem e deploy contínuo |

## 🚀 Como rodar localmente

Pré-requisito: [Node.js](https://nodejs.org/) 20 ou superior.

```bash
# 1. Clonar o repositório
git clone https://github.com/luizllllll/projeto-final-react.git
cd projeto-final-react

# 2. Instalar as dependências
npm install

# 3. Rodar em modo de desenvolvimento
npm run dev
```

Depois é só abrir o endereço que aparecer no terminal (normalmente http://localhost:5173).

### Scripts disponíveis

| Comando | O que faz |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção na pasta `dist/` |
| `npm run preview` | Abre localmente a versão de produção |
| `npm run lint` | Verifica o código com oxlint e ESLint |

## 🗺️ Rotas

| Rota | Página |
|---|---|
| `/` | Home |
| `/pokedex` | Lista paginada e busca |
| `/pokemon/:id` | Detalhes (aceita número ou nome: `/pokemon/25` ou `/pokemon/pikachu`) |
| `/favoritos` | Pokémon favoritados |
| `/sobre` | Objetivo, tecnologias e planejamento |
| `*` | Página 404 |

## 📁 Estrutura de pastas

```
src/
├── components/     → peças visuais reutilizáveis (Button, Card, Input, Header, PokemonCard...)
├── pages/          → uma tela por rota (Home, Pokedex, Detalhes, Favoritos, Sobre, NaoEncontrado)
├── services/
│   └── api.js      → toda a comunicação com a PokeAPI (fetch + response.ok + formatação)
├── contexts/       → ThemeContext/ThemeProvider e FavoritosContext/FavoritosProvider
├── hooks/          → useApi (requisições com loading/erro), useTheme e useFavoritos
├── App.jsx         → providers + BrowserRouter + rotas
└── main.jsx
docs/prints/        → prints de tela usados neste README
public/_redirects   → SPA fallback para Netlify
vercel.json         → SPA fallback para Vercel
```

## ☁️ Deploy

O projeto está publicado na **Vercel**, com **deploy contínuo**: cada `git push` na branch `main` gera uma nova versão automaticamente.

**SPA Fallback:** numa SPA existe só um `index.html`. Se alguém abrir direto um link como `/pokedex` ou `/pokemon/25`, o servidor procuraria um arquivo com esse nome e responderia **404**. Para evitar isso, o servidor é configurado para devolver sempre o `index.html`, e então o React Router mostra a página certa:

- **Vercel** (`vercel.json`):
  ```json
  { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
  ```
- **Netlify** (`public/_redirects`), caso o projeto seja publicado lá:
  ```
  /*    /index.html   200
  ```

**Testes feitos em produção:**
- ✅ Links diretos (`/`, `/pokedex`, `/pokemon/25`, `/pokemon/pikachu`, `/favoritos`, `/sobre` e uma rota inexistente) respondem **200** e abrem a página certa
- ✅ Chamadas à API funcionando (lista, busca, detalhes e "não encontrado")
- ✅ Navegação sem recarregar a página
- ✅ Layout responsivo testado em largura de celular (375-390px) e desktop
- ✅ Tema escuro e favoritos continuam salvos depois de recarregar a página

## ✅ Qualidade do código

Antes do deploy, o build de produção e as análises foram rodados localmente:

```bash
npm run build   # ✓ build concluído sem erros
npm run lint    # oxlint + ESLint: 0 erros e 0 avisos
```

---

## 📝 Entregas

### Entregável 7 - Entrega parcial

🏷️ Versão exata desta entrega: [`entregavel-7`](https://github.com/luizllllll/projeto-final-react/tree/entregavel-7)

- Estrutura de pastas (`components`, `pages`, `services`, `contexts`, `hooks`) e planejamento do escopo
- React Router com Layout (Header, Footer e `<Outlet />`) e páginas no menu
- `services/api.js` com a função de fetch pronta
- Componentes base (Button, Card, Input, Badge, Alert) com Tailwind
- **ThemeContext** com tema claro/escuro salvo no `localStorage`

### Entregável 8 - Deploy e documentação

🏷️ Versão exata desta entrega: [`entregavel-8`](https://github.com/luizllllll/projeto-final-react/tree/entregavel-8)

- **Parte 1:** `npm run build` e lint rodados localmente, sem erros nem avisos. O ESLint foi adicionado ao projeto, junto com o oxlint que já vinha no Vite.
- **Parte 2:** deploy na Vercel com SPA Fallback (`vercel.json`, e `_redirects` para a Netlify), mais testes em produção de responsividade, API e navegação.
- **Parte 3:** este README, com descrição, prints de desktop e mobile, tecnologias, instruções para rodar localmente e os links do deploy.
- **Parte 4:** reflexão abaixo.
- **Extra:** página de **Favoritos** com Context API + `localStorage`, que completa o escopo planejado na entrega 7.

## 💭 Reflexões

### Entregável 8: Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?

**Um projeto publicado é uma prova, não uma promessa.** Escrever "sei React" no currículo é fácil. Mandar um link que abre um app funcionando, que qualquer pessoa testa em 10 segundos no celular, mostra na prática que você sabe construir, terminar e entregar um produto. O deploy também mostra competências que vão além do código: configurar build, resolver o roteamento no servidor (SPA fallback), lidar com ambiente de produção e manter deploy contínuo. Isso é o dia a dia de uma equipe de verdade.

**A documentação mostra como você pensa e se comunica.** Desenvolvimento é trabalho em equipe, e um código que só o autor entende vale pouco. Um README claro mostra organização, cuidado com quem vai usar ou manter o projeto e capacidade de explicar decisões técnicas, como a estrutura de pastas, o uso de Context API ou o SPA fallback. Essas habilidades contam tanto quanto saber programar.

**Por que o README é a primeira coisa que o recrutador lê:**
- **É a página inicial do repositório.** O GitHub mostra o README logo abaixo dos arquivos. É o "cartão de visita" do projeto.
- **O recrutador tem pouco tempo.** Ele costuma analisar muitos candidatos e não vai clonar e rodar cada projeto. Em poucos segundos, o README precisa responder: o que é, o que faz, com quais tecnologias e onde ver funcionando.
- **Nem todo recrutador é técnico.** Prints, uma descrição clara e um link para testar permitem que qualquer pessoa entenda o valor do projeto sem ler código.
- **Ele filtra quem vai para a próxima etapa.** Um repositório sem README, ou com o texto padrão do template, passa a impressão de projeto abandonado ou incompleto, mesmo que o código seja bom. Um README caprichado faz o recrutador querer olhar o código e abre espaço para conversar sobre o projeto na entrevista.

**Resumindo:** o código mostra o que você sabe fazer, o deploy prova que funciona e o README garante que alguém vai descobrir isso. Os três juntos transformam um exercício de faculdade num item de portfólio que ajuda a conseguir uma vaga.

### Entregável 7: Qual a importância de separar as páginas (`pages`) dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?

Separar por responsabilidade evita arquivos enormes, código repetido e mudanças que quebram outras partes:

- **`components` (como mostrar):** peças visuais genéricas e **reutilizáveis**. O mesmo `Card` aparece na Home, na página Sobre e na tela de "não encontrado". Se o visual muda, a alteração acontece num lugar só.
- **`pages` (o que mostrar nesta tela):** cada página corresponde a uma rota e monta a tela juntando componentes e dados. A pasta funciona como um índice das telas do app.
- **`services` (de onde vêm os dados):** as páginas não sabem a URL da API nem como o `fetch` trata erros, só chamam `buscarPokemon(id)`. Se a API mudar, só o `api.js` é alterado, e o tratamento de erros (`response.ok`, 404) é escrito uma vez só.
- **`hooks` e `contexts`:** lógica reaproveitável (`useApi`) e dados globais (tema e favoritos), sem *prop drilling*.

Isso aplica o princípio da **responsabilidade única**, em que cada arquivo tem um motivo para mudar. O código fica mais fácil de ler, manter e testar, facilita o trabalho em equipe e deixa o projeto crescer de forma organizada. Os favoritos desta entrega, por exemplo, entraram como peças novas (Context, hook, componente e página) sem reescrever nada do que já funcionava.

---

## 🎓 Trilha da disciplina

Todas as atividades seguem o tema Pokémon e vão evoluindo até este projeto:

| # | Atividade | Repositório |
|---|---|---|
| 1 | Minha Pokédex: componentes e JSX | [atividade-react1](https://github.com/luizllllll/atividade-react1) |
| 2 | Pokédex UI: biblioteca de componentes com Tailwind | [atividade-react2](https://github.com/luizllllll/atividade-react2) |
| 3 | Poké Mart: carrinho com `useState` | [atividade-react3](https://github.com/luizllllll/atividade-react3) |
| 4 | Missões do Treinador: lifting state up e `useEffect` | [atividade-react4](https://github.com/luizllllll/atividade-react4) |
| 5 | Pokédex com React Router | [atividade-react5](https://github.com/luizllllll/atividade-react5) |
| 6 | Pokédex consumindo a PokeAPI | [atividade-react6](https://github.com/luizllllll/atividade-react6) |
| 7 e 8 | **PokéReact** (projeto final) | você está aqui 🙂 |

---

Dados e imagens fornecidos pela [PokeAPI](https://pokeapi.co/). Pokémon e seus nomes são marcas registradas da Nintendo, Game Freak e Creatures. Projeto feito apenas para fins educacionais.
