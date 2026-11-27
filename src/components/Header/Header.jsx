import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import clsx from 'clsx';
import ThemeToggle from '../ThemeToggle/ThemeToggle';

const links = [
  { para: '/', texto: 'Home', fim: true },
  { para: '/pokedex', texto: 'Pokédex', fim: false },
  { para: '/favoritos', texto: 'Favoritos', fim: true },
  { para: '/sobre', texto: 'Sobre', fim: true },
];

function classeDoLink({ isActive }) {
  return clsx(
    'block rounded-md px-3 py-2 font-medium transition-colors',
    isActive ? 'bg-white text-red-600' : 'text-white hover:bg-white/15'
  );
}

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-red-600 shadow-lg dark:bg-red-800">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" onClick={() => setMenuAberto(false)} className="flex items-center gap-2 text-xl font-extrabold text-white">
          <span className="inline-block h-6 w-6 rounded-full border-4 border-gray-900 bg-white" />
          PokéReact
        </Link>

        <div className="flex items-center gap-1">
          <ul className="hidden gap-1 md:flex">
            {links.map((link) => (
              <li key={link.para}>
                <NavLink to={link.para} end={link.fim} className={classeDoLink}>
                  {link.texto}
                </NavLink>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          <button
            type="button"
            className="rounded-md p-2 text-xl text-white hover:bg-white/15 md:hidden"
            onClick={() => setMenuAberto(!menuAberto)}
            aria-label="Abrir menu"
            aria-expanded={menuAberto}
          >
            {menuAberto ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {menuAberto && (
        <ul className="flex flex-col gap-1 border-t border-white/20 px-4 py-3 md:hidden">
          {links.map((link) => (
            <li key={link.para}>
              <NavLink to={link.para} end={link.fim} className={classeDoLink} onClick={() => setMenuAberto(false)}>
                {link.texto}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

export default Header;
