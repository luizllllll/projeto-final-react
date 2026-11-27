function Spinner({ texto = 'Carregando...' }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-10">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-red-500 dark:border-gray-700 dark:border-t-red-500" />
      <p className="font-medium text-gray-600 dark:text-gray-300">{texto}</p>
    </div>
  );
}

export default Spinner;
