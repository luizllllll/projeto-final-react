import { useEffect, useState } from 'react';
import { ThemeContext } from './ThemeContext';

const CHAVE_STORAGE = 'pokereact-tema';

// Lê a preferência salva. Se não houver, usa o tema do sistema operacional.
function temaInicial() {
  try {
    const salvo = localStorage.getItem(CHAVE_STORAGE);
    if (salvo === 'claro' || salvo === 'escuro') return salvo;
  } catch {
    // localStorage pode estar bloqueado (ex.: aba anônima): segue para o padrão
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro';
}

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(temaInicial);

  // Sempre que o tema muda: aplica a classe "dark" no <html> (Tailwind) e salva no localStorage
  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'escuro');
    try {
      localStorage.setItem(CHAVE_STORAGE, tema);
    } catch {
      // se não der para salvar, o tema só não fica lembrado
    }
  }, [tema]);

  function alternarTema() {
    setTema((atual) => (atual === 'escuro' ? 'claro' : 'escuro'));
  }

  return <ThemeContext.Provider value={{ tema, alternarTema }}>{children}</ThemeContext.Provider>;
}
