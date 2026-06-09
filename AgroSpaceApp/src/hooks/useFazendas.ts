import { useState, useEffect, useCallback } from 'react';
import { FazendaComClima } from '@/types';
import { buscarFazendas, buscarClima, calcularRisco } from '@/services/api';

// ============================================================
// Custom Hook - encapsula a lógica de buscar fazendas + clima
// Demonstra: custom hooks, loading states, tratamento de erro
// ============================================================

interface UseFazendasResultado {
  fazendas: FazendaComClima[];
  carregando: boolean;
  erro: string | null;
  origemDados: string;
  recarregar: () => void;
}

export function useFazendas(): UseFazendasResultado {
  const [fazendas, setFazendas] = useState<FazendaComClima[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [origemDados, setOrigemDados] = useState('');

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(null);

    try {
      // 1. Busca a lista de fazendas (API C# ou mock)
      const respFazendas = await buscarFazendas();
      if (!respFazendas.dados) {
        throw new Error('Não foi possível carregar fazendas');
      }
      setOrigemDados(respFazendas.origem);

      // 2. Para cada fazenda, busca o clima e calcula o risco
      //    Promise.all para buscar em paralelo (mais rápido)
      const comClima = await Promise.all(
        respFazendas.dados.map(async (fazenda) => {
          const respClima = await buscarClima(fazenda);
          const clima = respClima.dados ?? undefined;
          const nivelRiscoAtual = clima
            ? calcularRisco(fazenda.cultura, clima)
            : undefined;
          return { ...fazenda, clima, nivelRiscoAtual } as FazendaComClima;
        })
      );

      setFazendas(comClima);
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Erro desconhecido');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  return { fazendas, carregando, erro, origemDados, recarregar: carregar };
}
