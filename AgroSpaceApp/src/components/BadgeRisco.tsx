import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NivelRisco } from '@/types';
import { useTema } from '@/contexts/TemaContext';
import { corDoRisco, raio, espacamento } from '@/theme';
import { rotuloRisco } from '@/utils';

// ============================================================
// Componente reutilizável: Badge de nível de risco
// Demonstra: componentização, props tipadas
// ============================================================

interface BadgeRiscoProps {
  nivel: NivelRisco;
  compacto?: boolean;
}

export function BadgeRisco({ nivel, compacto = false }: BadgeRiscoProps) {
  const { tema } = useTema();
  const cor = corDoRisco(nivel, tema);

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: cor + '22', borderColor: cor },
        compacto && styles.compacto,
      ]}
    >
      <View style={[styles.dot, { backgroundColor: cor }]} />
      <Text style={[styles.texto, { color: cor }, compacto && styles.textoCompacto]}>
        {compacto ? nivel : rotuloRisco(nivel)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: espacamento.sm,
    paddingVertical: 4,
    borderRadius: raio.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  compacto: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  texto: {
    fontSize: 12,
    fontWeight: '700',
  },
  textoCompacto: {
    fontSize: 10,
  },
});
