import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTema } from '@/contexts/TemaContext';
import { useFazendas } from '@/hooks/useFazendas';
import { espacamento, raio } from '@/theme';
import { SkeletonCard } from '@/components/Feedback';
import { CardFazenda } from '@/components/CardFazenda';
import { FazendaComClima } from '@/types';
import { pesoRisco } from '@/utils';

// ============================================================
// Tela HOME - Dashboard principal
// Mostra: indicadores em tempo real, resumo, alertas prioritários
// ============================================================

export function HomeScreen({ navigation }: any) {
  const { tema } = useTema();
  const { fazendas, carregando, origemDados, recarregar } = useFazendas();

  // Calcula estatísticas do dashboard (useMemo para performance)
  const stats = useMemo(() => {
    const total = fazendas.length;
    const emRisco = fazendas.filter(
      (f) => f.nivelRiscoAtual && f.nivelRiscoAtual !== 'BAIXO'
    ).length;
    const criticas = fazendas.filter((f) => f.nivelRiscoAtual === 'CRITICO').length;
    const tempMedia =
      total > 0
        ? (fazendas.reduce((s, f) => s + (f.clima?.temperatura ?? 0), 0) / total).toFixed(1)
        : '0';
    return { total, emRisco, criticas, tempMedia };
  }, [fazendas]);

  // Fazendas que precisam de atenção (ordenadas por risco)
  const prioritarias = useMemo(
    () =>
      [...fazendas]
        .filter((f) => f.nivelRiscoAtual && f.nivelRiscoAtual !== 'BAIXO')
        .sort((a, b) => pesoRisco(b.nivelRiscoAtual) - pesoRisco(a.nivelRiscoAtual))
        .slice(0, 3),
    [fazendas]
  );

  function irParaDetalhe(fazenda: FazendaComClima) {
    navigation.navigate('DetalheFazenda', { fazenda });
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: tema.cores.fundo }]} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.conteudo}
        refreshControl={
          <RefreshControl refreshing={carregando} onRefresh={recarregar} tintColor={tema.cores.primaria} />
        }
      >
        {/* Cabeçalho */}
        <View style={styles.header}>
          <Text style={[styles.saudacao, { color: tema.cores.textoSecundario }]}>
            🛰️ AgroSpace
          </Text>
          <Text style={[styles.titulo, { color: tema.cores.texto }]}>
            Monitoramento por Satélite
          </Text>
          {origemDados === 'NASA_POWER' && (
            <Text style={[styles.fonte, { color: tema.cores.primaria }]}>
              ● Dados ao vivo da NASA POWER
            </Text>
          )}
          {origemDados === 'MOCK' && (
            <Text style={[styles.fonte, { color: tema.cores.aviso }]}>
              ● Dados de demonstração
            </Text>
          )}
        </View>

        {/* Cards de indicadores */}
        <View style={styles.statsGrid}>
          <CardStat label="Fazendas" valor={stats.total} cor={tema.cores.secundaria} tema={tema} />
          <CardStat label="Em risco" valor={stats.emRisco} cor={tema.cores.riscoAlto} tema={tema} />
          <CardStat label="Críticas" valor={stats.criticas} cor={tema.cores.riscoCritico} tema={tema} />
          <CardStat label="Temp. média" valor={`${stats.tempMedia}°`} cor={tema.cores.primaria} tema={tema} />
        </View>

        {/* Seção: precisam de atenção */}
        <Text style={[styles.secaoTitulo, { color: tema.cores.texto }]}>
          Precisam de atenção
        </Text>

        {carregando ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : prioritarias.length > 0 ? (
          prioritarias.map((f) => (
            <CardFazenda key={f.id} fazenda={f} aoPressionar={irParaDetalhe} />
          ))
        ) : (
          <View style={[styles.tudoBem, { backgroundColor: tema.cores.superficie, borderColor: tema.cores.borda }]}>
            <Text style={styles.tudoBemEmoji}>✅</Text>
            <Text style={[styles.tudoBemTexto, { color: tema.cores.texto }]}>
              Todas as fazendas em condições normais
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

/** Subcomponente: card de indicador */
function CardStat({ label, valor, cor, tema }: any) {
  return (
    <View style={[styles.statCard, { backgroundColor: tema.cores.superficie, borderColor: tema.cores.borda }]}>
      <Text style={[styles.statValor, { color: cor }]}>{valor}</Text>
      <Text style={[styles.statLabel, { color: tema.cores.textoSecundario }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  conteudo: { padding: espacamento.md, paddingBottom: espacamento.xxl },
  header: { marginBottom: espacamento.lg },
  saudacao: { fontSize: 14, fontWeight: '600' },
  titulo: { fontSize: 26, fontWeight: '800', marginTop: 2 },
  fonte: { fontSize: 12, marginTop: espacamento.xs, fontWeight: '600' },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: espacamento.sm,
    marginBottom: espacamento.lg,
  },
  statCard: {
    flex: 1,
    minWidth: '46%',
    borderRadius: raio.lg,
    borderWidth: 1,
    padding: espacamento.md,
  },
  statValor: { fontSize: 28, fontWeight: '800' },
  statLabel: { fontSize: 13, marginTop: 2 },
  secaoTitulo: { fontSize: 18, fontWeight: '700', marginBottom: espacamento.md },
  tudoBem: {
    borderRadius: raio.lg,
    borderWidth: 1,
    padding: espacamento.xl,
    alignItems: 'center',
  },
  tudoBemEmoji: { fontSize: 40, marginBottom: espacamento.sm },
  tudoBemTexto: { fontSize: 15, fontWeight: '600', textAlign: 'center' },
});
