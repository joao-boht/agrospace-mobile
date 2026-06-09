import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '@/contexts/TemaContext';
import { useFavoritos } from '@/contexts/FavoritosContext';
import { useFazendas } from '@/hooks/useFazendas';
import { espacamento, raio } from '@/theme';
import { CardFazenda } from '@/components/CardFazenda';
import { EstadoVazio, Carregando } from '@/components/Feedback';
import { FazendaComClima } from '@/types';
import { obterHistorico, limparHistorico, adicionarAoHistorico } from '@/storage';
import { emojiCultura } from '@/utils';

// ============================================================
// Tela FAVORITOS - fazendas salvas + histórico recente
// Demonstra: persistência local, useFocusEffect
// ============================================================

export function FavoritosScreen({ navigation }: any) {
  const { tema } = useTema();
  const { favoritos } = useFavoritos();
  const { fazendas, carregando } = useFazendas();
  const [historico, setHistorico] = useState<number[]>([]);

  // Recarrega histórico sempre que a tela ganha foco
  useFocusEffect(
    useCallback(() => {
      obterHistorico().then(setHistorico);
    }, [])
  );

  const fazendasFavoritas = fazendas.filter((f) => favoritos.includes(f.id));
  const fazendasHistorico = historico
    .map((id) => fazendas.find((f) => f.id === id))
    .filter((f): f is FazendaComClima => f !== undefined);

  function irParaDetalhe(fazenda: FazendaComClima) {
    adicionarAoHistorico(fazenda.id);
    navigation.navigate('DetalheFazenda', { fazenda });
  }

  async function aoLimparHistorico() {
    await limparHistorico();
    setHistorico([]);
  }

  if (carregando) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: tema.cores.fundo }]} edges={['top']}>
        <Carregando />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: tema.cores.fundo }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.titulo, { color: tema.cores.texto }]}>Favoritos</Text>
        <Text style={[styles.subtitulo, { color: tema.cores.textoSecundario }]}>
          {fazendasFavoritas.length} fazenda(s) salva(s)
        </Text>
      </View>

      <FlatList
        data={fazendasFavoritas}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <CardFazenda fazenda={item} aoPressionar={irParaDetalhe} />}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EstadoVazio
            icone="⭐"
            titulo="Nenhum favorito ainda"
            descricao="Toque na estrela de uma fazenda para salvá-la aqui"
          />
        }
        ListFooterComponent={
          fazendasHistorico.length > 0 ? (
            <View style={styles.historicoSecao}>
              <View style={styles.historicoHeader}>
                <Text style={[styles.secaoTitulo, { color: tema.cores.texto }]}>
                  Histórico recente
                </Text>
                <TouchableOpacity onPress={aoLimparHistorico}>
                  <Text style={[styles.limpar, { color: tema.cores.erro }]}>Limpar</Text>
                </TouchableOpacity>
              </View>
              {fazendasHistorico.map((f) => (
                <TouchableOpacity
                  key={`hist-${f.id}`}
                  onPress={() => irParaDetalhe(f)}
                  style={[styles.histItem, { backgroundColor: tema.cores.superficie, borderColor: tema.cores.borda }]}
                >
                  <Text style={styles.histEmoji}>{emojiCultura(f.cultura)}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.histNome, { color: tema.cores.texto }]}>{f.nome}</Text>
                    <Text style={[styles.histLocal, { color: tema.cores.textoSecundario }]}>
                      {f.cidade}/{f.estado}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color={tema.cores.textoTerciario} />
                </TouchableOpacity>
              ))}
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: espacamento.md, paddingTop: espacamento.sm },
  titulo: { fontSize: 26, fontWeight: '800' },
  subtitulo: { fontSize: 14, marginTop: 2 },
  lista: { padding: espacamento.md, flexGrow: 1 },
  historicoSecao: { marginTop: espacamento.xl },
  historicoHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: espacamento.md },
  secaoTitulo: { fontSize: 18, fontWeight: '700' },
  limpar: { fontSize: 14, fontWeight: '600' },
  histItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: raio.md,
    borderWidth: 1,
    padding: espacamento.md,
    marginBottom: espacamento.sm,
    gap: espacamento.sm,
  },
  histEmoji: { fontSize: 24 },
  histNome: { fontSize: 15, fontWeight: '600' },
  histLocal: { fontSize: 13, marginTop: 2 },
});
