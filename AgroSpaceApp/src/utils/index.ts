import { TipoCultura, NivelRisco } from '@/types';

// ============================================================
// Funções utilitárias reutilizáveis
// ============================================================

/** Retorna o emoji correspondente à cultura */
export function emojiCultura(cultura: TipoCultura): string {
  const mapa: Record<TipoCultura, string> = {
    soja: '🌱',
    milho: '🌽',
    cafe: '☕',
  };
  return mapa[cultura] ?? '🌾';
}

/** Retorna o nome formatado da cultura */
export function nomeCultura(cultura: TipoCultura): string {
  const mapa: Record<TipoCultura, string> = {
    soja: 'Soja',
    milho: 'Milho',
    cafe: 'Café',
  };
  return mapa[cultura] ?? cultura;
}

/** Retorna rótulo amigável do nível de risco */
export function rotuloRisco(nivel: NivelRisco): string {
  const mapa: Record<NivelRisco, string> = {
    BAIXO: 'Risco Baixo',
    MEDIO: 'Risco Médio',
    ALTO: 'Risco Alto',
    CRITICO: 'Risco Crítico',
  };
  return mapa[nivel] ?? nivel;
}

/** Peso numérico do risco para ordenação */
export function pesoRisco(nivel?: NivelRisco): number {
  const mapa: Record<NivelRisco, number> = {
    BAIXO: 1,
    MEDIO: 2,
    ALTO: 3,
    CRITICO: 4,
  };
  return nivel ? mapa[nivel] : 0;
}

/** Formata uma data ISO para exibição amigável */
export function formatarData(iso: string): string {
  try {
    const data = new Date(iso);
    return data.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

/** Formata área em hectares */
export function formatarArea(hectares: number): string {
  return `${hectares.toLocaleString('pt-BR')} ha`;
}
