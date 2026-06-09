import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '@/contexts/TemaContext';
import { useFavoritos } from '@/contexts/FavoritosContext';
import { espacamento, raio, corDoRisco } from '@/theme';
import { BadgeRisco } from '@/components/BadgeRisco';
import { FazendaComClima } from '@/types';
import { emojiCultura, nomeCultura, formatarArea, formatarData } from '@/utils';
import { gerarAlerta } from '@/services/api';

// ============================================================
// Tela DETALHE - informações completas de uma fazenda
// ============================================================

export function DetalheFazendaScreen({ route, navigation }: any) {
  const { tema } = useTema();
  const { ehFavorito, alternarFavorito } = useFavoritos();
  const fazenda: FazendaComClima = route.params.fazenda;
  const favorito = ehFavorito(fazenda.id);

  const alerta =
    fazenda.clima && fazenda.nivelRiscoAtual
      ? gerarAlerta(fazenda, fazenda.clima, fazenda.nivelRiscoAtual)
      : null;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: tema.cores.fundo }]} edges={['top']}>
      {/* Barra superior */}
      <View style={styles.barraTopo}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="arrow-back" size={26} color={tema.cores.texto} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => alternarFavorito(fazenda.id)}>
          <Ionicons
            name={favorito ? 'star' : 'star-outline'}
            size={26}
            color={favorito ? tema.cores.aviso : tema.cores.textoTerciario}
          />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.conteudo}>
        {/* Cabeçalho da fazenda */}
        <Text style={styles.emojiGrande}>{emojiCultura(fazenda.cultura)}</Text>
        <Text style={[styles.nome, { color: tema.cores.texto }]}>{fazenda.nome}</Text>
        <Text style={[styles.local, { color: tema.cores.textoSecundario }]}>
          📍 {fazenda.cidade}/{fazenda.estado}
        </Text>

        {fazenda.nivelRiscoAtual && (
          <View style={styles.badgeContainer}>
            <BadgeRisco nivel={fazenda.nivelRiscoAtual} />
          </View>
        )}

        {/* Alerta ativo */}
        {alerta && (
          <View style={[styles.alertaBox, { backgroundColor: corDoRisco(alerta.nivel, tema) + '18', borderColor: corDoRisco(alerta.nivel, tema) }]}>
            <Text style={[styles.alertaTitulo, { color: corDoRisco(alerta.nivel, tema) }]}>
              ⚠️ {alerta.mensagem}
            </Text>
            <Text style={[styles.alertaRec, { color: tema.cores.texto }]}>
              💡 {alerta.recomendacao}
            </Text>
          </View>
        )}

        {/* Dados climáticos */}
        <Text style={[styles.secaoTitulo, { color: tema.cores.texto }]}>Clima atual (satélite)</Text>
        <View style={styles.climaGrid}>
          <ClimaCard icone="🌡️" label="Temperatura" valor={`${fazenda.clima?.temperatura ?? '--'}°C`} tema={tema} />
          <ClimaCard icone="💧" label="Umidade" valor={`${fazenda.clima?.umidade ?? '--'}%`} tema={tema} />
          <ClimaCard icone="🌧️" label="Precipitação" valor={`${fazenda.clima?.precipitacao ?? '--'}mm`} tema={tema} />
          <ClimaCard icone="☀️" label="Irradiação" valor={`${fazenda.clima?.irradiacaoSolar ?? '--'}`} tema={tema} />
        </View>

        {/* Dados da fazenda */}
        <Text style={[styles.secaoTitulo, { color: tema.cores.texto }]}>Informações</Text>
        <View style={[styles.infoBox, { backgroundColor: tema.cores.superficie, borderColor: tema.cores.borda }]}>
          <InfoLinha label="Cultura" valor={nomeCultura(fazenda.cultura)} tema={tema} />
          <InfoLinha label="Área" valor={formatarArea(fazenda.areaHectares)} tema={tema} />
          <InfoLinha label="Latitude" valor={fazenda.latitude.toFixed(4)} tema={tema} />
          <InfoLinha label="Longitude" valor={fazenda.longitude.toFixed(4)} tema={tema} />
          {fazenda.clima && (
            <InfoLinha label="Atualizado" valor={formatarData(fazenda.clima.atualizadoEm)} tema={tema} ultima />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ClimaCard({ icone, label, valor, tema }: any) {
  return (
    <View style={[styles.climaCard, { backgroundColor: tema.cores.superficie, borderColor: tema.cores.borda }]}>
      <Text style={styles.climaIcone}>{icone}</Text>
      <Text style={[styles.climaValor, { color: tema.cores.texto }]}>{valor}</Text>
      <Text style={[styles.climaLabel, { color: tema.cores.textoSecundario }]}>{label}</Text>
    </View>
  );
}

function InfoLinha({ label, valor, tema, ultima }: any) {
  return (
    <View style={[styles.infoLinha, !ultima && { borderBottomColor: tema.cores.borda, borderBottomWidth: 1 }]}>
      <Text style={[styles.infoLabel, { color: tema.cores.textoSecundario }]}>{label}</Text>
      <Text style={[styles.infoValor, { color: tema.cores.texto }]}>{valor}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  barraTopo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: espacamento.md,
    paddingVertical: espacamento.sm,
  },
  conteudo: { padding: espacamento.lg, alignItems: 'center', paddingBottom: espacamento.xxl },
  emojiGrande: { fontSize: 64, marginBottom: espacamento.sm },
  nome: { fontSize: 24, fontWeight: '800', textAlign: 'center' },
  local: { fontSize: 15, marginTop: 4 },
  badgeContainer: { marginTop: espacamento.md },
  alertaBox: {
    width: '100%',
    borderRadius: raio.lg,
    borderWidth: 1,
    padding: espacamento.md,
    marginTop: espacamento.lg,
  },
  alertaTitulo: { fontSize: 15, fontWeight: '700' },
  alertaRec: { fontSize: 14, marginTop: espacamento.sm, lineHeight: 20 },
  secaoTitulo: { fontSize: 18, fontWeight: '700', alignSelf: 'flex-start', marginTop: espacamento.xl, marginBottom: espacamento.md },
  climaGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: espacamento.sm, width: '100%' },
  climaCard: {
    flex: 1,
    minWidth: '46%',
    borderRadius: raio.lg,
    borderWidth: 1,
    padding: espacamento.md,
    alignItems: 'center',
  },
  climaIcone: { fontSize: 28 },
  climaValor: { fontSize: 22, fontWeight: '800', marginTop: espacamento.xs },
  climaLabel: { fontSize: 12, marginTop: 2 },
  infoBox: { width: '100%', borderRadius: raio.lg, borderWidth: 1, paddingHorizontal: espacamento.md },
  infoLinha: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: espacamento.md },
  infoLabel: { fontSize: 14 },
  infoValor: { fontSize: 14, fontWeight: '600' },
});
