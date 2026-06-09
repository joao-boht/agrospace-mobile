import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '@/contexts/TemaContext';
import { useFazendas } from '@/hooks/useFazendas';
import { espacamento, raio } from '@/theme';
import { CardFazenda } from '@/components/CardFazenda';
import { Carregando, EstadoVazio } from '@/components/Feedback';
import { FazendaComClima, TipoCultura, CampoOrdenacao } from '@/types';
import { pesoRisco, nomeCultura } from '@/utils';
import { adicionarAoHistorico } from '@/storage';

// ============================================================
// Tela LISTAGENS - exibição com filtros, busca e ordenação
// Demonstra: FlatList, filtros, busca textual, ordenação
// ============================================================

type FiltroCultura = TipoCultura | 'todas';

export function ListagemScreen({ navigation }: any) {
  const { tema } = useTema();
  const { fazendas, carregando, recarregar } = useFazendas();

  const [busca, setBusca] = useState('');
  const [filtroCultura, setFiltroCultura] = useState<FiltroCultura>('todas');
  const [ordenarPor, setOrdenarPor] = useState<CampoOrdenacao>('nome');

  // Aplica busca + filtro + ordenação (useMemo para não recalcular à toa)
  const fazendasFiltradas = useMemo(() => {
    let resultado = [...fazendas];

    // 1. Busca textual (nome ou cidade)
    if (busca.trim()) {
      const termo = busca.toLowerCase();
      resultado = resultado.filter(
        (f) =>
          f.nome.toLowerCase().includes(termo) ||
          f.cidade.toLowerCase().includes(termo) ||
          f.estado.toLowerCase().includes(termo)
      );
    }

    // 2. Filtro por cultura
    if (filtroCultura !== 'todas') {
      resultado = resultado.filter((f) => f.cultura === filtroCultura);
    }

    // 3. Ordenação
    resultado.sort((a, b) => {
      switch (ordenarPor) {
        case 'nome':
          return a.nome.localeCompare(b.nome);
        case 'risco':
          return pesoRisco(b.nivelRiscoAtual) - pesoRisco(a.nivelRiscoAtual);
        case 'temperatura':
          return (b.clima?.temperatura ?? 0) - (a.clima?.temperatura ?? 0);
        case 'area':
          return b.areaHectares - a.areaHectares;
        default:
          return 0;
      }
    });

    return resultado;
  }, [fazendas, busca, filtroCultura, ordenarPor]);

  function irParaDetalhe(fazenda: FazendaComClima) {
    adicionarAoHistorico(fazenda.id); // registra no histórico
    navigation.navigate('DetalheFazenda', { fazenda });
  }

  const culturas: FiltroCultura[] = ['todas', 'soja', 'milho', 'cafe'];
  const ordenacoes: { campo: CampoOrdenacao; label: string }[] = [
    { campo: 'nome', label: 'Nome' },
    { campo: 'risco', label: 'Risco' },
    { campo: 'temperatura', label: 'Temp.' },
    { campo: 'area', label: 'Área' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: tema.cores.fundo }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.titulo, { color: tema.cores.texto }]}>Fazendas</Text>
        <Text style={[styles.subtitulo, { color: tema.cores.textoSecundario }]}>
          {fazendasFiltradas.length} de {fazendas.length} fazendas
        </Text>
      </View>

      {/* Campo de busca */}
      <View style={[styles.buscaContainer, { backgroundColor: tema.cores.superficie, borderColor: tema.cores.borda }]}>
        <Ionicons name="search" size={20} color={tema.cores.textoTerciario} />
        <TextInput
          style={[styles.buscaInput, { color: tema.cores.texto }]}
          placeholder="Buscar por nome ou cidade..."
          placeholderTextColor={tema.cores.textoTerciario}
          value={busca}
          onChangeText={setBusca}
        />
        {busca.length > 0 && (
          <TouchableOpacity onPress={() => setBusca('')}>
            <Ionicons name="close-circle" size={20} color={tema.cores.textoTerciario} />
          </TouchableOpacity>
        )}
      </View>

      {/* Filtros de cultura */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow} contentContainerStyle={styles.chipsConteudo}>
        {culturas.map((c) => {
          const ativo = filtroCultura === c;
          return (
            <TouchableOpacity
              key={c}
              onPress={() => setFiltroCultura(c)}
              style={[
                styles.chip,
                {
                  backgroundColor: ativo ? tema.cores.primaria : tema.cores.superficie,
                  borderColor: ativo ? tema.cores.primaria : tema.cores.borda,
                },
              ]}
            >
              <Text style={[styles.chipTexto, { color: ativo ? tema.cores.fundo : tema.cores.textoSecundario }]}>
                {c === 'todas' ? 'Todas' : nomeCultura(c)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Ordenação */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow} contentContainerStyle={styles.chipsConteudo}>
        <Text style={[styles.ordenarLabel, { color: tema.cores.textoTerciario }]}>Ordenar:</Text>
        {ordenacoes.map((o) => {
          const ativo = ordenarPor === o.campo;
          return (
            <TouchableOpacity
              key={o.campo}
              onPress={() => setOrdenarPor(o.campo)}
              style={[styles.chipPequeno, { borderColor: ativo ? tema.cores.secundaria : tema.cores.borda }]}
            >
              <Text style={[styles.chipTexto, { color: ativo ? tema.cores.secundaria : tema.cores.textoTerciario }]}>
                {o.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Lista */}
      {carregando ? (
        <Carregando texto="Buscando fazendas..." />
      ) : (
        <FlatList
          data={fazendasFiltradas}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <CardFazenda fazenda={item} aoPressionar={irParaDetalhe} />}
          contentContainerStyle={styles.lista}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EstadoVazio
              titulo="Nenhuma fazenda encontrada"
              descricao="Tente ajustar a busca ou os filtros"
            />
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: espacamento.md, paddingTop: espacamento.sm },
  titulo: { fontSize: 26, fontWeight: '800' },
  subtitulo: { fontSize: 14, marginTop: 2 },
  buscaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: espacamento.md,
    marginTop: espacamento.md,
    paddingHorizontal: espacamento.md,
    borderRadius: raio.md,
    borderWidth: 1,
    gap: espacamento.sm,
  },
  buscaInput: { flex: 1, paddingVertical: espacamento.md, fontSize: 15 },
  chipsRow: { marginTop: espacamento.sm, maxHeight: 44, flexGrow: 0 },
  chipsConteudo: { paddingHorizontal: espacamento.md, gap: espacamento.sm, alignItems: 'center' },
  chip: {
    paddingHorizontal: espacamento.md,
    paddingVertical: espacamento.sm,
    borderRadius: raio.full,
    borderWidth: 1,
  },
  chipPequeno: {
    paddingHorizontal: espacamento.md,
    paddingVertical: 6,
    borderRadius: raio.full,
    borderWidth: 1,
  },
  chipTexto: { fontSize: 13, fontWeight: '600' },
  ordenarLabel: { fontSize: 13, alignSelf: 'center', marginRight: 4 },
  lista: { padding: espacamento.md, paddingTop: espacamento.sm },
});
