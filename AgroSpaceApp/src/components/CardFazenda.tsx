import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FazendaComClima } from '@/types';
import { useTema } from '@/contexts/TemaContext';
import { useFavoritos } from '@/contexts/FavoritosContext';
import { raio, espacamento } from '@/theme';
import { emojiCultura, nomeCultura, formatarArea } from '@/utils';
import { BadgeRisco } from './BadgeRisco';

// ============================================================
// Componente reutilizável: Card de Fazenda
// Demonstra: componentização, props, uso de Context, animação de toque
// ============================================================

interface CardFazendaProps {
  fazenda: FazendaComClima;
  aoPressionar: (fazenda: FazendaComClima) => void;
}

export function CardFazenda({ fazenda, aoPressionar }: CardFazendaProps) {
  const { tema } = useTema();
  const { ehFavorito, alternarFavorito } = useFavoritos();
  const favorito = ehFavorito(fazenda.id);

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => aoPressionar(fazenda)}
      style={[
        styles.card,
        { backgroundColor: tema.cores.superficie, borderColor: tema.cores.borda },
      ]}
    >
      <View style={styles.cabecalho}>
        <View style={styles.tituloLinha}>
          <Text style={styles.emoji}>{emojiCultura(fazenda.cultura)}</Text>
          <View style={styles.tituloTexto}>
            <Text style={[styles.nome, { color: tema.cores.texto }]} numberOfLines={1}>
              {fazenda.nome}
            </Text>
            <Text style={[styles.local, { color: tema.cores.textoSecundario }]}>
              {fazenda.cidade}/{fazenda.estado} · {nomeCultura(fazenda.cultura)}
            </Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => alternarFavorito(fazenda.id)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name={favorito ? 'star' : 'star-outline'}
            size={24}
            color={favorito ? tema.cores.aviso : tema.cores.textoTerciario}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.rodape}>
        {fazenda.clima && (
          <View style={styles.climaInfo}>
            <Text style={[styles.climaItem, { color: tema.cores.textoSecundario }]}>
              🌡️ {fazenda.clima.temperatura}°C
            </Text>
            <Text style={[styles.climaItem, { color: tema.cores.textoSecundario }]}>
              💧 {fazenda.clima.precipitacao}mm
            </Text>
            <Text style={[styles.climaItem, { color: tema.cores.textoSecundario }]}>
              📐 {formatarArea(fazenda.areaHectares)}
            </Text>
          </View>
        )}
        {fazenda.nivelRiscoAtual && <BadgeRisco nivel={fazenda.nivelRiscoAtual} compacto />}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: raio.lg,
    borderWidth: 1,
    padding: espacamento.md,
    marginBottom: espacamento.sm,
  },
  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  tituloLinha: {
    flexDirection: 'row',
    flex: 1,
    marginRight: espacamento.sm,
  },
  emoji: {
    fontSize: 28,
    marginRight: espacamento.sm,
  },
  tituloTexto: {
    flex: 1,
  },
  nome: {
    fontSize: 16,
    fontWeight: '700',
  },
  local: {
    fontSize: 13,
    marginTop: 2,
  },
  rodape: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: espacamento.md,
  },
  climaInfo: {
    flexDirection: 'row',
    gap: espacamento.md,
  },
  climaItem: {
    fontSize: 13,
  },
});
