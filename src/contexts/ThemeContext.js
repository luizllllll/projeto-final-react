import { createContext } from 'react';

// Context: deixa o tema disponível para QUALQUER componente, sem passar props de pai em filho.
// O valor (tema e alternarTema) é fornecido pelo <ThemeProvider> (ThemeProvider.jsx).
export const ThemeContext = createContext(null);
