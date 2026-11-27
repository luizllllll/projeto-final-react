import clsx from 'clsx';

// Card base: uma "caixa" com fundo, sombra e cantos arredondados que se adapta ao tema
function Card({ titulo, descricao, children, className }) {
  return (
    <div
      className={clsx(
        'rounded-2xl bg-white p-5 shadow-md transition-colors dark:bg-gray-800 dark:shadow-black/30',
        className
      )}
    >
      {titulo && <h2 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">{titulo}</h2>}
      {descricao && <p className="text-gray-600 dark:text-gray-300">{descricao}</p>}
      {children}
    </div>
  );
}

export default Card;
