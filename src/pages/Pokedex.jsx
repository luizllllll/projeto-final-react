import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Input from '../components/Input/Input';
import Button from '../components/Button/Button';
import Spinner from '../components/Spinner/Spinner';
import Alert from '../components/Alert/Alert';
import BotaoFavorito from '../components/BotaoFavorito/BotaoFavorito';
import { useApi } from '../hooks/useApi';
import { listarPokemons } from '../services/api';

const POR_PAGINA = 24;

// Função estável (fora do componente) para o useApi: recebe o número da página
function listarPagina(pagina, opcoes) {
  return listarPokemons({ limite: POR_PAGINA, inicio: (pagina - 1) * POR_PAGINA }, opcoes);
}

function Pokedex() {
  const navigate = useNavigate();
  // A página atual fica na URL (?pagina=2): dá para compartilhar o link e o "voltar" funciona
  const [searchParams, setSearchParams] = useSearchParams();
  const pagina = Math.max(1, Number(searchParams.get('pagina')) || 1);

  const { dados, carregando, erro } = useApi(listarPagina, pagina);

  const [busca, setBusca] = useState('');
  const [erroBusca, setErroBusca] = useState('');

  function handleBuscar(evento) {
    evento.preventDefault();
    if (busca.trim() === '') {
      setErroBusca('Digite o nome ou o número de um Pokémon.');
      return;
    }
    navigate(`/pokemon/${busca.trim().toLowerCase()}`);
  }

  function irParaPagina(nova) {
    setSearchParams({ pagina: String(nova) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const totalPaginas = dados ? Math.ceil(dados.total / POR_PAGINA) : 1;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Pokédex</h1>
          <p className="text-gray-600 dark:text-gray-400">Clique em um Pokémon para ver os detalhes.</p>
        </div>

        <form onSubmit={handleBuscar} noValidate className="flex w-full items-start gap-2 md:max-w-md">
          <div className="flex-1">
            <Input
              placeholder="Buscar por nome ou número"
              value={busca}
              onChange={(e) => {
                setBusca(e.target.value);
                setErroBusca('');
              }}
              error={erroBusca}
            />
          </div>
          <Button type="submit">Buscar</Button>
        </form>
      </div>

      {carregando && <Spinner texto="Carregando Pokémon..." />}
      {erro && <Alert variant="error">{erro}</Alert>}

      {dados && (
        <>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {dados.itens.map((p) => (
              <li key={p.id} className="relative">
                <Link
                  to={`/pokemon/${p.id}`}
                  className="flex flex-col items-center rounded-2xl bg-white p-4 shadow-md transition hover:-translate-y-1 hover:shadow-lg dark:bg-gray-800"
                >
                  <img src={p.imagem} alt={p.nome} loading="lazy" className="h-24 w-24 object-contain" />
                  <span className="text-xs font-semibold text-gray-400">#{String(p.id).padStart(3, '0')}</span>
                  <span className="font-semibold capitalize">{p.nome}</span>
                </Link>
                {/* Fica fora do Link para o clique no coração não abrir os detalhes */}
                <BotaoFavorito pokemon={p} className="absolute right-2 top-2" />
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-center gap-3">
            <Button variant="secondary" disabled={pagina <= 1} onClick={() => irParaPagina(pagina - 1)}>
              ← Anterior
            </Button>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Página {pagina} de {totalPaginas}
            </span>
            <Button variant="secondary" disabled={!dados.temMais} onClick={() => irParaPagina(pagina + 1)}>
              Próxima →
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default Pokedex;
