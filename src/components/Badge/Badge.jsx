import clsx from 'clsx';

const cores = {
  blue: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  green: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  red: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  yellow: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  gray: 'bg-gray-300 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
};

function Badge({ children, color = 'blue' }) {
  return (
    <span className={clsx('inline-block rounded-full px-3 py-1 text-xs font-semibold', cores[color])}>
      {children}
    </span>
  );
}

export default Badge;
