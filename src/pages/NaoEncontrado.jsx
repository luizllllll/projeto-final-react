import { Link } from 'react-router-dom';
import EstadoVazio from '../components/EstadoVazio/EstadoVazio';

function NaoEncontrado() {
  return (
    <EstadoVazio emoji="🧭" titulo="Página não encontrada" mensagem="Esse endereço não existe no PokéReact.">
      <Link to="/" className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700">
        Voltar para a Home
      </Link>
    </EstadoVazio>
  );
}

export default NaoEncontrado;
