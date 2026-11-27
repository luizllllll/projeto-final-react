import { useEffect, useState } from 'react';
import { FavoritosContext } from './FavoritosContext';

const CHAVE_STORAGE = 'pokereact-favoritos';

function favoritosSalvos() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_STORAGE));
    return Array.isArray(salvo) ? salvo : [];
  } catch {
    return [];
  }
}

export function FavoritosProvider({ children }) {
  // Cada favorito guarda só o necessário para mostrar o card: { id, nome, imagem }
  const [favoritos, setFavoritos] = useState(favoritosSalvos);

  // Sempre que a lista muda, salva no localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CHAVE_STORAGE, JSON.stringify(favoritos));
    } catch {
      // se não der para salvar, os favoritos só não ficam lembrados
    }
  }, [favoritos]);

  function ehFavorito(id) {
    return favoritos.some((f) => f.id === id);
  }

  // Adiciona ou remove, sempre criando um array novo (sem mutar o estado)
  function alternarFavorito({ id, nome, imagem }) {
    setFavoritos((atuais) =>
      atuais.some((f) => f.id === id)
        ? atuais.filter((f) => f.id !== id)
        : [...atuais, { id, nome, imagem }].sort((a, b) => a.id - b.id)
    );
  }

  function limparFavoritos() {
    setFavoritos([]);
  }

  return (
    <FavoritosContext.Provider value={{ favoritos, ehFavorito, alternarFavorito, limparFavoritos }}>
      {children}
    </FavoritosContext.Provider>
  );
}
