import { Link } from 'react-router-dom';
import Card from '../components/Card/Card';
import PokemonCard from '../components/PokemonCard/PokemonCard';
import Spinner from '../components/Spinner/Spinner';
import Alert from '../components/Alert/Alert';
import { useApi } from '../hooks/useApi';
import { buscarPokemon } from '../services/api';

// Calculado uma vez ao carregar o módulo: muda a cada dia, entre os 151 primeiros
const ID_DO_DIA = (new Date().getDate() % 151) + 1;

function Home() {
  const { dados: destaque, carregando, erro } = useApi(buscarPokemon, ID_DO_DIA);

  return (
    <div className="flex flex-col gap-10">
      <section className="grid items-center gap-8 rounded-3xl bg-gradient-to-br from-red-600 to-red-800 p-8 text-white shadow-xl md:grid-cols-5 md:p-12">
        <div className="md:col-span-3">
          <h1 className="mb-4 text-4xl font-extrabold leading-tight sm:text-5xl">Sua Pokédex, rápida e no seu bolso.</h1>
          <p className="mb-8 text-lg text-red-100">
            Explore mais de mil Pokémon com dados ao vivo da PokeAPI. Busque pelo nome ou número, veja tipos e
            status e navegue sem recarregar a página.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/pokedex"
              className="rounded-lg bg-white px-6 py-3 font-semibold text-red-700 shadow transition hover:bg-red-50"
            >
              Abrir a Pokédex
            </Link>
            <Link
              to="/sobre"
              className="rounded-lg border border-white/60 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Sobre o projeto
            </Link>
          </div>
        </div>

        <div className="md:col-span-2">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-red-100">⭐ Pokémon do dia</p>
          {carregando && <Spinner texto="Carregando destaque..." claro />}
          {erro && <Alert variant="error">{erro}</Alert>}
          {destaque && (
            <Link to={`/pokemon/${destaque.id}`} className="block transition hover:-translate-y-1">
              <PokemonCard pokemon={destaque} compacto />
            </Link>
          )}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Card titulo="🔎 Busca" descricao="Encontre qualquer Pokémon pelo nome ou pelo número da Pokédex." />
        <Card titulo="📊 Detalhes" descricao="Tipos, altura, peso e status base de cada Pokémon." />
        <Card titulo="🌙 Tema escuro" descricao="Alterne o tema no topo da página. Sua escolha fica salva." />
      </section>
    </div>
  );
}

export default Home;
