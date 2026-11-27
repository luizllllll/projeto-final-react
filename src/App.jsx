import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeProvider';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Pokedex from './pages/Pokedex';
import Detalhes from './pages/Detalhes';
import Sobre from './pages/Sobre';
import NaoEncontrado from './pages/NaoEncontrado';

function App() {
  return (
    // ThemeProvider por fora: todas as páginas e componentes enxergam o tema
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="pokedex" element={<Pokedex />} />
            <Route path="pokemon/:id" element={<Detalhes />} />
            <Route path="sobre" element={<Sobre />} />
            <Route path="*" element={<NaoEncontrado />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
