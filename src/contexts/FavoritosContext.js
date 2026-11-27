import { createContext } from 'react';

// Context dos favoritos: qualquer componente consegue ler e alterar a lista de favoritos.
// O valor é fornecido pelo <FavoritosProvider> (FavoritosProvider.jsx).
export const FavoritosContext = createContext(null);
