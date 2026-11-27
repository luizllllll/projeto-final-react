import Card from '../components/Card/Card';
import Badge from '../components/Badge/Badge';

const etapas = [
  { texto: 'Estrutura de pastas (components, pages, services, contexts, hooks)', feito: true },
  { texto: 'React Router com Layout (Header, Footer e Outlet)', feito: true },
  { texto: 'Serviço de API (services/api.js) conectado à PokeAPI', feito: true },
  { texto: 'Componentes base com Tailwind (Button, Card, Input...)', feito: true },
  { texto: 'Tema claro/escuro com Context API e localStorage', feito: true },
  { texto: 'Favoritos salvos (Context + localStorage)', feito: true },
  { texto: 'Deploy na Vercel com SPA fallback', feito: true },
  { texto: 'README documentado com prints e links', feito: true },
  { texto: 'Melhoria futura: filtro por tipo na Pokédex', feito: false },
];

const tecnologias = ['React 19', 'Vite', 'React Router', 'Tailwind CSS', 'Context API', 'PokeAPI'];

function Sobre() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Sobre o projeto</h1>
        <p className="text-gray-600 dark:text-gray-400">
          PokéReact é o projeto final da disciplina de Desenvolvimento de Interfaces Dinâmicas e Reativas.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card titulo="🎯 Objetivo">
          <p className="text-gray-600 dark:text-gray-300">
            Uma Pokédex web que consome dados reais da PokeAPI, com navegação entre páginas sem recarregar (SPA),
            busca, detalhes de cada Pokémon e tema claro/escuro, aplicando tudo que foi visto nas aulas.
          </p>
        </Card>

        <Card titulo="🧰 Tecnologias">
          <div className="flex flex-wrap gap-2">
            {tecnologias.map((t) => (
              <Badge key={t} color="red">
                {t}
              </Badge>
            ))}
          </div>
        </Card>
      </div>

      <Card titulo="🗺️ Planejamento">
        <ul className="flex flex-col gap-2">
          {etapas.map((etapa) => (
            <li key={etapa.texto} className="flex items-center gap-3">
              <span className="text-lg">{etapa.feito ? '✅' : '⬜'}</span>
              <span className={etapa.feito ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500 dark:text-gray-400'}>
                {etapa.texto}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

export default Sobre;
