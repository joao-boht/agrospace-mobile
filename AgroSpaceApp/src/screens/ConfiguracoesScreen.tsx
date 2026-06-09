import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '@/contexts/TemaContext';
import { espacamento, raio } from '@/theme';
import { ModoTema, NivelRisco, PreferenciasUsuario } from '@/types';
import { obterPreferencias, salvarPreferencias } from '@/storage';

// ============================================================
// Tela CONFIGURAÇÕES - tema, notificações e perfil
// Demonstra: dark mode toggle, persistência de preferências
// ============================================================

export function ConfiguracoesScreen() {
  const { tema, modoTema, alterarModoTema } = useTema();
  const [prefs, setPrefs] = useState<PreferenciasUsuario | null>(null);

  useEffect(() => {
    obterPreferencias().then(setPrefs);
  }, []);

  async function atualizarPref(parcial: Partial<PreferenciasUsuario>) {
    if (!prefs) return;
    const novas = { ...prefs, ...parcial };
    setPrefs(novas);
    await salvarPreferencias(novas);
  }

  const modos: { valor: ModoTema; label: string; icone: keyof typeof Ionicons.glyphMap }[] = [
    { valor: 'claro', label: 'Claro', icone: 'sunny' },
    { valor: 'escuro', label: 'Escuro', icone: 'moon' },
    { valor: 'auto', label: 'Automático', icone: 'phone-portrait' },
  ];

  const niveis: NivelRisco[] = ['MEDIO', 'ALTO', 'CRITICO'];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: tema.cores.fundo }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={[styles.titulo, { color: tema.cores.texto }]}>Configurações</Text>

        {/* Perfil */}
        <View style={[styles.perfilCard, { backgroundColor: tema.cores.superficie, borderColor: tema.cores.borda }]}>
          <View style={[styles.avatar, { backgroundColor: tema.cores.primaria }]}>
            <Text style={styles.avatarTexto}>JB</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.perfilNome, { color: tema.cores.texto }]}>João Boht</Text>
            <Text style={[styles.perfilEmail, { color: tema.cores.textoSecundario }]}>
              RM 558690 · Produtor
            </Text>
          </View>
        </View>

        {/* Tema */}
        <Text style={[styles.secaoTitulo, { color: tema.cores.texto }]}>Aparência</Text>
        <View style={[styles.card, { backgroundColor: tema.cores.superficie, borderColor: tema.cores.borda }]}>
          <Text style={[styles.cardLabel, { color: tema.cores.textoSecundario }]}>Tema do aplicativo</Text>
          <View style={styles.temaOpcoes}>
            {modos.map((m) => {
              const ativo = modoTema === m.valor;
              return (
                <TouchableOpacity
                  key={m.valor}
                  onPress={() => alterarModoTema(m.valor)}
                  style={[
                    styles.temaBotao,
                    {
                      backgroundColor: ativo ? tema.cores.primaria : tema.cores.fundoSecundario,
                      borderColor: ativo ? tema.cores.primaria : tema.cores.borda,
                    },
                  ]}
                >
                  <Ionicons
                    name={m.icone}
                    size={22}
                    color={ativo ? tema.cores.fundo : tema.cores.textoSecundario}
                  />
                  <Text style={[styles.temaLabel, { color: ativo ? tema.cores.fundo : tema.cores.textoSecundario }]}>
                    {m.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Notificações */}
        <Text style={[styles.secaoTitulo, { color: tema.cores.texto }]}>Notificações</Text>
        <View style={[styles.card, { backgroundColor: tema.cores.superficie, borderColor: tema.cores.borda }]}>
          <View style={styles.switchLinha}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.switchTitulo, { color: tema.cores.texto }]}>Alertas ativos</Text>
              <Text style={[styles.switchDesc, { color: tema.cores.textoSecundario }]}>
                Receber notificações de risco climático
              </Text>
            </View>
            <Switch
              value={prefs?.notificacoesAtivas ?? true}
              onValueChange={(v) => atualizarPref({ notificacoesAtivas: v })}
              trackColor={{ false: tema.cores.borda, true: tema.cores.primaria }}
              thumbColor="#fff"
            />
          </View>

          {prefs?.notificacoesAtivas && (
            <View style={styles.nivelSecao}>
              <Text style={[styles.cardLabel, { color: tema.cores.textoSecundario }]}>
                Notificar a partir de:
              </Text>
              <View style={styles.nivelOpcoes}>
                {niveis.map((n) => {
                  const ativo = prefs?.nivelMinimoNotificacao === n;
                  return (
                    <TouchableOpacity
                      key={n}
                      onPress={() => atualizarPref({ nivelMinimoNotificacao: n })}
                      style={[
                        styles.nivelBotao,
                        {
                          backgroundColor: ativo ? tema.cores.secundaria : tema.cores.fundoSecundario,
                          borderColor: ativo ? tema.cores.secundaria : tema.cores.borda,
                        },
                      ]}
                    >
                      <Text style={[styles.nivelTexto, { color: ativo ? tema.cores.fundo : tema.cores.textoSecundario }]}>
                        {n}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}
        </View>

        {/* Sobre */}
        <Text style={[styles.secaoTitulo, { color: tema.cores.texto }]}>Sobre</Text>
        <View style={[styles.card, { backgroundColor: tema.cores.superficie, borderColor: tema.cores.borda }]}>
          <LinhaInfo label="Aplicativo" valor="AgroSpace" tema={tema} />
          <LinhaInfo label="Versão" valor="1.0.0" tema={tema} />
          <LinhaInfo label="Dados climáticos" valor="NASA POWER" tema={tema} />
          <LinhaInfo label="Desenvolvido por" valor="João Boht" tema={tema} ultima />
        </View>

        <Text style={[styles.rodape, { color: tema.cores.textoTerciario }]}>
          🛰️ AgroSpace · Global Solution FIAP 2026/1
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function LinhaInfo({ label, valor, tema, ultima }: any) {
  return (
    <View style={[styles.infoLinha, !ultima && { borderBottomColor: tema.cores.borda, borderBottomWidth: 1 }]}>
      <Text style={[styles.infoLabel, { color: tema.cores.textoSecundario }]}>{label}</Text>
      <Text style={[styles.infoValor, { color: tema.cores.texto }]}>{valor}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  conteudo: { padding: espacamento.md, paddingBottom: espacamento.xxl },
  titulo: { fontSize: 26, fontWeight: '800', marginBottom: espacamento.lg },
  perfilCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: raio.lg,
    borderWidth: 1,
    padding: espacamento.md,
    gap: espacamento.md,
  },
  avatar: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  avatarTexto: { fontSize: 20, fontWeight: '800', color: '#fff' },
  perfilNome: { fontSize: 18, fontWeight: '700' },
  perfilEmail: { fontSize: 14, marginTop: 2 },
  secaoTitulo: { fontSize: 16, fontWeight: '700', marginTop: espacamento.xl, marginBottom: espacamento.sm },
  card: { borderRadius: raio.lg, borderWidth: 1, padding: espacamento.md },
  cardLabel: { fontSize: 13, marginBottom: espacamento.sm },
  temaOpcoes: { flexDirection: 'row', gap: espacamento.sm },
  temaBotao: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: espacamento.md,
    borderRadius: raio.md,
    borderWidth: 1,
    gap: espacamento.xs,
  },
  temaLabel: { fontSize: 13, fontWeight: '600' },
  switchLinha: { flexDirection: 'row', alignItems: 'center' },
  switchTitulo: { fontSize: 15, fontWeight: '600' },
  switchDesc: { fontSize: 13, marginTop: 2 },
  nivelSecao: { marginTop: espacamento.md, paddingTop: espacamento.md, borderTopWidth: 1, borderTopColor: 'transparent' },
  nivelOpcoes: { flexDirection: 'row', gap: espacamento.sm },
  nivelBotao: { flex: 1, alignItems: 'center', paddingVertical: espacamento.sm, borderRadius: raio.md, borderWidth: 1 },
  nivelTexto: { fontSize: 13, fontWeight: '700' },
  infoLinha: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: espacamento.md },
  infoLabel: { fontSize: 14 },
  infoValor: { fontSize: 14, fontWeight: '600' },
  rodape: { textAlign: 'center', fontSize: 12, marginTop: espacamento.xl },
});
