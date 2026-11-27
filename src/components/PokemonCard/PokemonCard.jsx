import clsx from 'clsx';

// Classes escritas por extenso para o Tailwind conseguir gerar o CSS
const coresDosTipos = {
  normal: 'bg-stone-400 text-white',
  fire: 'bg-orange-500 text-white',
  water: 'bg-blue-500 text-white',
  grass: 'bg-green-500 text-white',
  electric: 'bg-yellow-400 text-gray-900',
  ice: 'bg-cyan-300 text-gray-900',
  fighting: 'bg-red-700 text-white',
  poison: 'bg-purple-500 text-white',
  ground: 'bg-amber-600 text-white',
  flying: 'bg-indigo-300 text-gray-900',
  psychic: 'bg-pink-500 text-white',
  bug: 'bg-lime-500 text-gray-900',
  rock: 'bg-yellow-700 text-white',
  ghost: 'bg-violet-700 text-white',
  dragon: 'bg-indigo-600 text-white',
  dark: 'bg-gray-700 text-white',
  steel: 'bg-slate-400 text-white',
  fairy: 'bg-pink-300 text-gray-900',
};

const nomesDosStatus = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  'special-attack': 'Atq. Esp.',
  'special-defense': 'Def. Esp.',
  speed: 'Velocidade',
};

// Card completo de um Pokémon (usado na página de Detalhes e no destaque da Home)
function PokemonCard({ pokemon, compacto = false }) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-md transition-colors dark:bg-gray-800">
      <div className="flex justify-center bg-gradient-to-b from-gray-100 to-gray-200 p-4 dark:from-gray-700 dark:to-gray-800">
        <img
          src={pokemon.imagem}
          alt={pokemon.nome}
          className={clsx('object-contain drop-shadow-lg', compacto ? 'h-32 w-32' : 'h-56 w-56')}
        />
      </div>

      <div className="p-5">
        <p className="text-sm font-semibold text-gray-400">#{String(pokemon.id).padStart(3, '0')}</p>
        <h3 className="mb-3 text-2xl font-bold capitalize text-gray-900 dark:text-white">{pokemon.nome}</h3>

        <div className="mb-4 flex flex-wrap gap-2">
          {pokemon.tipos.map((tipo) => (
            <span
              key={tipo}
              className={clsx(
                'rounded-full px-3 py-1 text-xs font-semibold capitalize',
                coresDosTipos[tipo] ?? 'bg-gray-300 text-gray-900'
              )}
            >
              {tipo}
            </span>
          ))}
        </div>

        <div className="mb-4 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-lg bg-gray-100 p-2 dark:bg-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-400">Altura</p>
            <p className="font-bold text-gray-900 dark:text-white">{pokemon.altura} m</p>
          </div>
          <div className="rounded-lg bg-gray-100 p-2 dark:bg-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-400">Peso</p>
            <p className="font-bold text-gray-900 dark:text-white">{pokemon.peso} kg</p>
          </div>
        </div>

        {!compacto && (
          <ul className="flex flex-col gap-2">
            {pokemon.status.map((s) => (
              <li key={s.nome} className="flex items-center gap-2 text-sm">
                <span className="w-20 shrink-0 text-gray-600 dark:text-gray-400">{nomesDosStatus[s.nome] ?? s.nome}</span>
                <span className="w-8 text-right font-semibold text-gray-900 dark:text-white">{s.valor}</span>
                <div className="h-2 flex-1 rounded-full bg-gray-200 dark:bg-gray-700">
                  <div
                    className="h-2 rounded-full bg-red-500"
                    style={{ width: `${Math.min((s.valor / 150) * 100, 100)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default PokemonCard;
