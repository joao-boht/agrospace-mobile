import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useTema } from '@/contexts/TemaContext';
import { espacamento, raio } from '@/theme';

// ============================================================
// Componentes auxiliares: loading e estado vazio
// ============================================================

/** Indicador de carregamento centralizado */
export function Carregando({ texto = 'Carregando...' }: { texto?: string }) {
  const { tema } = useTema();
  return (
    <View style={styles.centro}>
      <ActivityIndicator size="large" color={tema.cores.primaria} />
      <Text style={[styles.textoCarregando, { color: tema.cores.textoSecundario }]}>
        {texto}
      </Text>
    </View>
  );
}

/** Skeleton loading - retângulos animados simulando conteúdo */
export function SkeletonCard() {
  const { tema } = useTema();
  return (
    <View
      style={[
        styles.skeleton,
        { backgroundColor: tema.cores.superficie, borderColor: tema.cores.borda },
      ]}
    >
      <View style={[styles.skeletonLinha, { backgroundColor: tema.cores.superficieElevada, width: '60%' }]} />
      <View style={[styles.skeletonLinha, { backgroundColor: tema.cores.superficieElevada, width: '40%' }]} />
      <View style={[styles.skeletonLinha, { backgroundColor: tema.cores.superficieElevada, width: '80%', marginTop: espacamento.md }]} />
    </View>
  );
}

/** Estado vazio - quando não há dados para mostrar */
export function EstadoVazio({ icone = '🌾', titulo, descricao }: { icone?: string; titulo: string; descricao?: string }) {
  const { tema } = useTema();
  return (
    <View style={styles.centro}>
      <Text style={styles.iconeVazio}>{icone}</Text>
      <Text style={[styles.tituloVazio, { color: tema.cores.texto }]}>{titulo}</Text>
      {descricao && (
        <Text style={[styles.descVazio, { color: tema.cores.textoSecundario }]}>{descricao}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: espacamento.xl,
  },
  textoCarregando: {
    marginTop: espacamento.md,
    fontSize: 14,
  },
  skeleton: {
    borderRadius: raio.lg,
    borderWidth: 1,
    padding: espacamento.md,
    marginBottom: espacamento.sm,
  },
  skeletonLinha: {
    height: 12,
    borderRadius: raio.sm,
    marginBottom: espacamento.sm,
  },
  iconeVazio: {
    fontSize: 56,
    marginBottom: espacamento.md,
  },
  tituloVazio: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  descVazio: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: espacamento.sm,
  },
});
