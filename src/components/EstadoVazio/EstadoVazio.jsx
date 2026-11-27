import Card from '../Card/Card';

// Tela amigável para "não encontrado" / "vazio". O botão de ação vem como children.
function EstadoVazio({ emoji = '🔍', titulo, mensagem, children }) {
  return (
    <Card className="flex flex-col items-center px-6 py-10 text-center">
      <span className="mb-3 text-6xl">{emoji}</span>
      <h2 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">{titulo}</h2>
      <p className="mb-6 max-w-md text-gray-600 dark:text-gray-300">{mensagem}</p>
      {children}
    </Card>
  );
}

export default EstadoVazio;
