import { Link } from 'react-router-dom';
import Button from '../components/Button/Button';
import EstadoVazio from '../components/EstadoVazio/EstadoVazio';
import BotaoFavorito from '../components/BotaoFavorito/BotaoFavorito';
import { useFavoritos } from '../hooks/useFavoritos';

function Favoritos() {
  const { favoritos, limparFavoritos } = useFavoritos();

  if (favoritos.length === 0) {
    return (
      <EstadoVazio
        emoji="🤍"
        titulo="Nenhum favorito ainda"
        mensagem="Toque no coração de um Pokémon na Pokédex ou na página de detalhes para salvá-lo aqui."
      >
        <Link to="/pokedex" className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700">
          Abrir a Pokédex
        </Link>
      </EstadoVazio>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Meus favoritos</h1>
          <p className="text-gray-600 dark:text-gray-400">
            {favoritos.length} {favoritos.length === 1 ? 'Pokémon salvo' : 'Pokémon salvos'} neste navegador.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={limparFavoritos}>
          Limpar favoritos
        </Button>
      </div>

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {favoritos.map((p) => (
          <li key={p.id} className="relative">
            <Link
              to={`/pokemon/${p.id}`}
              className="flex flex-col items-center rounded-2xl bg-white p-4 shadow-md transition hover:-translate-y-1 hover:shadow-lg dark:bg-gray-800"
            >
              <img src={p.imagem} alt={p.nome} loading="lazy" className="h-24 w-24 object-contain" />
              <span className="text-xs font-semibold text-gray-400">#{String(p.id).padStart(3, '0')}</span>
              <span className="font-semibold capitalize">{p.nome}</span>
            </Link>
            <BotaoFavorito pokemon={p} className="absolute right-2 top-2" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Favoritos;
