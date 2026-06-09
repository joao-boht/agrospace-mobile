import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { Tema, temaClaro, temaEscuro } from '@/theme';
import { ModoTema } from '@/types';
import { obterPreferencias, salvarPreferencias } from '@/storage';

// ============================================================
// Context de Tema - estado global (Context API)
// Gerencia modo claro/escuro/automático com persistência
// ============================================================

interface TemaContextType {
  tema: Tema;
  modoTema: ModoTema;
  alterarModoTema: (modo: ModoTema) => void;
}

const TemaContext = createContext<TemaContextType | undefined>(undefined);

export function TemaProvider({ children }: { children: ReactNode }) {
  const esquemaSistema = useColorScheme(); // 'light' | 'dark' | null
  const [modoTema, setModoTema] = useState<ModoTema>('escuro');

  // Carrega preferência salva ao iniciar
  useEffect(() => {
    obterPreferencias().then((prefs) => setModoTema(prefs.modoTema));
  }, []);

  // Resolve o tema concreto baseado no modo escolhido
  function resolverTema(): Tema {
    if (modoTema === 'auto') {
      return esquemaSistema === 'light' ? temaClaro : temaEscuro;
    }
    return modoTema === 'claro' ? temaClaro : temaEscuro;
  }

  async function alterarModoTema(modo: ModoTema) {
    setModoTema(modo);
    const prefs = await obterPreferencias();
    await salvarPreferencias({ ...prefs, modoTema: modo });
  }

  return (
    <TemaContext.Provider value={{ tema: resolverTema(), modoTema, alterarModoTema }}>
      {children}
    </TemaContext.Provider>
  );
}

/** Hook para acessar o tema atual */
export function useTema(): TemaContextType {
  const ctx = useContext(TemaContext);
  if (!ctx) throw new Error('useTema deve ser usado dentro de TemaProvider');
  return ctx;
}
