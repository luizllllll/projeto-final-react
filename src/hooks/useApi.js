import { useEffect, useState } from 'react';
import { NaoEncontradoError } from '../services/api';

// Hook reutilizável para chamar qualquer função do services/api.js.
// Devolve { dados, carregando, erro, naoEncontrado } e cancela a requisição no cleanup.
//
// Uso: const { dados, carregando } = useApi(buscarPokemon, id);
export function useApi(funcaoDaApi, parametro) {
  const [estado, setEstado] = useState({
    dados: null,
    carregando: true,
    erro: '',
    naoEncontrado: false,
  });

  useEffect(() => {
    const controlador = new AbortController();

    async function carregar() {
      setEstado({ dados: null, carregando: true, erro: '', naoEncontrado: false });

      try {
        const dados = await funcaoDaApi(parametro, { signal: controlador.signal });
        setEstado({ dados, carregando: false, erro: '', naoEncontrado: false });
      } catch (e) {
        if (controlador.signal.aborted) return; // componente saiu da tela: ignora

        if (e instanceof NaoEncontradoError) {
          setEstado({ dados: null, carregando: false, erro: '', naoEncontrado: true });
        } else {
          const mensagem =
            e instanceof TypeError
              ? 'Falha na conexão. Verifique sua internet.'
              : `O servidor respondeu com erro (${e.message}).`;
          setEstado({ dados: null, carregando: false, erro: mensagem, naoEncontrado: false });
        }
      }
    }

    carregar();
    return () => controlador.abort();
  }, [funcaoDaApi, parametro]);

  return estado;
}
