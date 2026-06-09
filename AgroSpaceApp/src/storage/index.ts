import AsyncStorage from '@react-native-async-storage/async-storage';
import { PreferenciasUsuario } from '@/types';

// ============================================================
// Camada de persistência local usando AsyncStorage
// Centraliza todo acesso ao armazenamento do dispositivo
// ============================================================

const CHAVES = {
  FAVORITOS: '@agrospace:favoritos',
  PREFERENCIAS: '@agrospace:preferencias',
  HISTORICO: '@agrospace:historico',
} as const;

// ---------- FAVORITOS ----------

/** Retorna a lista de IDs de fazendas favoritas */
export async function obterFavoritos(): Promise<number[]> {
  try {
    const json = await AsyncStorage.getItem(CHAVES.FAVORITOS);
    return json ? JSON.parse(json) : [];
  } catch (erro) {
    console.error('Erro ao ler favoritos:', erro);
    return [];
  }
}

/** Salva a lista completa de favoritos */
export async function salvarFavoritos(ids: number[]): Promise<void> {
  try {
    await AsyncStorage.setItem(CHAVES.FAVORITOS, JSON.stringify(ids));
  } catch (erro) {
    console.error('Erro ao salvar favoritos:', erro);
  }
}

// ---------- PREFERÊNCIAS ----------

const PREFERENCIAS_PADRAO: PreferenciasUsuario = {
  modoTema: 'escuro',
  notificacoesAtivas: true,
  nivelMinimoNotificacao: 'ALTO',
};

/** Retorna as preferências do usuário (ou padrão se não houver) */
export async function obterPreferencias(): Promise<PreferenciasUsuario> {
  try {
    const json = await AsyncStorage.getItem(CHAVES.PREFERENCIAS);
    return json ? { ...PREFERENCIAS_PADRAO, ...JSON.parse(json) } : PREFERENCIAS_PADRAO;
  } catch (erro) {
    console.error('Erro ao ler preferências:', erro);
    return PREFERENCIAS_PADRAO;
  }
}

/** Salva as preferências do usuário */
export async function salvarPreferencias(prefs: PreferenciasUsuario): Promise<void> {
  try {
    await AsyncStorage.setItem(CHAVES.PREFERENCIAS, JSON.stringify(prefs));
  } catch (erro) {
    console.error('Erro ao salvar preferências:', erro);
  }
}

// ---------- HISTÓRICO ----------

/** Adiciona um ID ao histórico recente (máximo 10, mais recente primeiro) */
export async function adicionarAoHistorico(fazendaId: number): Promise<void> {
  try {
    const json = await AsyncStorage.getItem(CHAVES.HISTORICO);
    let historico: number[] = json ? JSON.parse(json) : [];
    // Remove se já existe e coloca no início (FIFO de 10)
    historico = historico.filter((id) => id !== fazendaId);
    historico.unshift(fazendaId);
    historico = historico.slice(0, 10);
    await AsyncStorage.setItem(CHAVES.HISTORICO, JSON.stringify(historico));
  } catch (erro) {
    console.error('Erro ao salvar histórico:', erro);
  }
}

/** Retorna o histórico recente */
export async function obterHistorico(): Promise<number[]> {
  try {
    const json = await AsyncStorage.getItem(CHAVES.HISTORICO);
    return json ? JSON.parse(json) : [];
  } catch (erro) {
    console.error('Erro ao ler histórico:', erro);
    return [];
  }
}

/** Limpa o histórico */
export async function limparHistorico(): Promise<void> {
  try {
    await AsyncStorage.removeItem(CHAVES.HISTORICO);
  } catch (erro) {
    console.error('Erro ao limpar histórico:', erro);
  }
}
