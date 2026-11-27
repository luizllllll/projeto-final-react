import clsx from 'clsx';

// claro = true: versão branca, para usar em cima de fundos coloridos (ex.: o destaque vermelho da Home)
function Spinner({ texto = 'Carregando...', claro = false }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-10">
      <div
        className={clsx(
          'h-12 w-12 animate-spin rounded-full border-4',
          claro ? 'border-white/30 border-t-white' : 'border-gray-200 border-t-red-500 dark:border-gray-700 dark:border-t-red-500'
        )}
      />
      <p className={clsx('font-medium', claro ? 'text-white' : 'text-gray-600 dark:text-gray-300')}>{texto}</p>
    </div>
  );
}

export default Spinner;
