import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TemaProvider, useTema } from '@/contexts/TemaContext';
import { FavoritosProvider } from '@/contexts/FavoritosContext';
import { Navegacao } from '@/navigation';

// ============================================================
// App raiz - monta os Providers globais e a navegação
// Hierarquia: SafeArea > Tema > Favoritos > Navegação
// ============================================================

function AppConteudo() {
  const { tema } = useTema();
  return (
    <>
      <StatusBar style={tema.modo === 'escuro' ? 'light' : 'dark'} />
      <Navegacao />
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <TemaProvider>
        <FavoritosProvider>
          <AppConteudo />
        </FavoritosProvider>
      </TemaProvider>
    </SafeAreaProvider>
  );
}
