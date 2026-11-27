// Camada de serviço: toda a comunicação com a PokeAPI fica aqui.
// As páginas e componentes só chamam estas funções, sem saber de URL ou de fetch.

const URL_BASE = 'https://pokeapi.co/api/v2';
const URL_IMAGEM = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork';

// Erro específico para respostas 404
export class NaoEncontradoError extends Error {}

// Função base de requisição: trata erros de rede (try/catch de quem chama) e erros HTTP (response.ok)
async function requisitar(caminho, opcoes = {}) {
  const resposta = await fetch(`${URL_BASE}${caminho}`, { signal: opcoes.signal });

  if (resposta.status === 404) {
    throw new NaoEncontradoError('Recurso não encontrado.');
  }
  if (!resposta.ok) {
    throw new Error(`Erro HTTP ${resposta.status}`);
  }

  return resposta.json();
}

// Pega o número do Pokémon a partir da URL que a API devolve (".../pokemon/25/")
function extrairId(url) {
  return Number(url.split('/').filter(Boolean).pop());
}

export function urlDaImagem(id) {
  return `${URL_IMAGEM}/${id}.png`;
}

// Lista paginada de Pokémon (só nome, número e imagem)
export async function listarPokemons({ limite = 20, inicio = 0 } = {}, opcoes = {}) {
  const dados = await requisitar(`/pokemon?limit=${limite}&offset=${inicio}`, opcoes);

  return {
    total: dados.count,
    temMais: dados.next !== null,
    itens: dados.results.map((p) => {
      const id = extrairId(p.url);
      return { id, nome: p.name, imagem: urlDaImagem(id) };
    }),
  };
}

// Detalhes completos de um Pokémon, por nome ou número
export async function buscarPokemon(nomeOuId, opcoes = {}) {
  const termo = String(nomeOuId).trim().toLowerCase();
  const dados = await requisitar(`/pokemon/${termo}`, opcoes);

  return {
    id: dados.id,
    nome: dados.name,
    imagem: dados.sprites.other['official-artwork'].front_default ?? urlDaImagem(dados.id),
    tipos: dados.types.map((t) => t.type.name),
    altura: dados.height / 10, // decímetros → metros
    peso: dados.weight / 10, // hectogramas → kg
    status: dados.stats.map((s) => ({ nome: s.stat.name, valor: s.base_stat })),
  };
}
