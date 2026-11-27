import { Link, useNavigate, useParams } from 'react-router-dom';
import PokemonCard from '../components/PokemonCard/PokemonCard';
import Spinner from '../components/Spinner/Spinner';
import Alert from '../components/Alert/Alert';
import Button from '../components/Button/Button';
import EstadoVazio from '../components/EstadoVazio/EstadoVazio';
import BotaoFavorito from '../components/BotaoFavorito/BotaoFavorito';
import { useApi } from '../hooks/useApi';
import { buscarPokemon } from '../services/api';

function Detalhes() {
  const { id } = useParams(); // /pokemon/25 ou /pokemon/pikachu
  const navigate = useNavigate();
  const { dados: pokemon, carregando, erro, naoEncontrado } = useApi(buscarPokemon, id);

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6">
      {carregando && <Spinner texto={`Buscando "${id}"...`} />}

      {erro && <Alert variant="error">{erro}</Alert>}

      {naoEncontrado && (
        <EstadoVazio
          titulo="Pokémon não encontrado"
          mensagem={`Não existe nenhum Pokémon chamado "${id}". Confira a escrita ou tente pelo número.`}
        >
          <Link to="/pokedex" className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700">
            Voltar para a Pokédex
          </Link>
        </EstadoVazio>
      )}

      {pokemon && (
        <>
          <div className="relative">
            <PokemonCard pokemon={pokemon} />
            <BotaoFavorito pokemon={pokemon} className="absolute right-4 top-4 h-11 w-11 text-2xl" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button variant="secondary" disabled={pokemon.id <= 1} onClick={() => navigate(`/pokemon/${pokemon.id - 1}`)}>
              ← #{String(pokemon.id - 1).padStart(3, '0')}
            </Button>
            <Link to="/pokedex" className="font-medium text-red-600 hover:underline dark:text-red-400">
              Ver todos
            </Link>
            <Button variant="secondary" onClick={() => navigate(`/pokemon/${pokemon.id + 1}`)}>
              #{String(pokemon.id + 1).padStart(3, '0')} →
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default Detalhes;
