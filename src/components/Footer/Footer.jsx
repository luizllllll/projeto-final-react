function Footer() {
  return (
    <footer className="bg-gray-900 p-4 text-center text-sm text-gray-400 dark:bg-black">
      <p>© 2026 PokéReact - Projeto final de Desenvolvimento de Interfaces Dinâmicas e Reativas.</p>
      <p>
        Dados da{' '}
        <a href="https://pokeapi.co/" target="_blank" rel="noreferrer" className="text-red-400 hover:underline">
          PokeAPI
        </a>
        .
      </p>
    </footer>
  );
}

export default Footer;
