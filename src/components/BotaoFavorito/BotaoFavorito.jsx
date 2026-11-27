import clsx from 'clsx';
import { useFavoritos } from '../../hooks/useFavoritos';

// Botão de coração que adiciona/remove o Pokémon dos favoritos (usa o FavoritosContext)
function BotaoFavorito({ pokemon, className }) {
  const { ehFavorito, alternarFavorito } = useFavoritos();
  const favorito = ehFavorito(pokemon.id);

  return (
    <button
      type="button"
      onClick={() => alternarFavorito(pokemon)}
      aria-pressed={favorito}
      aria-label={favorito ? `Remover ${pokemon.nome} dos favoritos` : `Adicionar ${pokemon.nome} aos favoritos`}
      title={favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
      className={clsx(
        'flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-lg shadow transition hover:scale-110 dark:bg-gray-900/80',
        className
      )}
    >
      {favorito ? '❤️' : '🤍'}
    </button>
  );
}

export default BotaoFavorito;
