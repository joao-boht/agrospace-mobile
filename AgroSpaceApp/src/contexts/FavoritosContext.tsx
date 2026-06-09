import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { obterFavoritos, salvarFavoritos } from '@/storage';

// ============================================================
// Context de Favoritos - estado global (Context API)
// Gerencia a lista de fazendas favoritas com persistência
// ============================================================

interface FavoritosContextType {
  favoritos: number[];
  alternarFavorito: (fazendaId: number) => void;
  ehFavorito: (fazendaId: number) => boolean;
}

const FavoritosContext = createContext<FavoritosContextType | undefined>(undefined);

export function FavoritosProvider({ children }: { children: ReactNode }) {
  const [favoritos, setFavoritos] = useState<number[]>([]);

  // Carrega favoritos salvos ao iniciar
  useEffect(() => {
    obterFavoritos().then(setFavoritos);
  }, []);

  async function alternarFavorito(fazendaId: number) {
    setFavoritos((atuais) => {
      const novos = atuais.includes(fazendaId)
        ? atuais.filter((id) => id !== fazendaId)
        : [...atuais, fazendaId];
      salvarFavoritos(novos); // persiste
      return novos;
    });
  }

  function ehFavorito(fazendaId: number): boolean {
    return favoritos.includes(fazendaId);
  }

  return (
    <FavoritosContext.Provider value={{ favoritos, alternarFavorito, ehFavorito }}>
      {children}
    </FavoritosContext.Provider>
  );
}

/** Hook para acessar os favoritos */
export function useFavoritos(): FavoritosContextType {
  const ctx = useContext(FavoritosContext);
  if (!ctx) throw new Error('useFavoritos deve ser usado dentro de FavoritosProvider');
  return ctx;
}
