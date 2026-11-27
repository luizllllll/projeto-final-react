import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

// Atalho para usar o tema em qualquer componente: const { tema, alternarTema } = useTheme();
export function useTheme() {
  const contexto = useContext(ThemeContext);
  if (!contexto) {
    throw new Error('useTheme precisa estar dentro de um <ThemeProvider>.');
  }
  return contexto;
}
