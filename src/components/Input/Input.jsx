import clsx from 'clsx';

function Input({ label, type = 'text', placeholder, value, onChange, error }) {
  return (
    <label className="flex flex-col gap-1">
      {label && <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={clsx(
          'rounded-lg border bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 dark:bg-gray-900 dark:text-white',
          error
            ? 'border-red-500 focus:ring-red-200 dark:focus:ring-red-900'
            : 'border-gray-300 focus:border-red-500 focus:ring-red-200 dark:border-gray-600 dark:focus:ring-red-900'
        )}
      />
      {error && <span className="text-sm text-red-600 dark:text-red-400">{error}</span>}
    </label>
  );
}

export default Input;
