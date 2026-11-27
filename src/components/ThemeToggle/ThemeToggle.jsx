import { useTheme } from '../../hooks/useTheme';

// Botão que alterna o tema usando o ThemeContext (não recebe nenhuma prop!)
function ThemeToggle() {
  const { tema, alternarTema } = useTheme();
  const escuro = tema === 'escuro';

  return (
    <button
      type="button"
      onClick={alternarTema}
      aria-label={escuro ? 'Ativar tema claro' : 'Ativar tema escuro'}
      title={escuro ? 'Tema claro' : 'Tema escuro'}
      className="rounded-full p-2 text-xl transition-colors hover:bg-white/10"
    >
      {escuro ? '☀️' : '🌙'}
    </button>
  );
}

export default ThemeToggle;
