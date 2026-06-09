// ============================================================
// Design System AgroSpace - tema espacial/agrícola
// Suporta modo claro e escuro
// ============================================================

export interface Tema {
  modo: 'claro' | 'escuro';
  cores: {
    fundo: string;
    fundoSecundario: string;
    superficie: string;
    superficieElevada: string;
    primaria: string;
    primariaEscura: string;
    secundaria: string;
    texto: string;
    textoSecundario: string;
    textoTerciario: string;
    borda: string;
    // Cores de risco
    riscoBaixo: string;
    riscoMedio: string;
    riscoAlto: string;
    riscoCritico: string;
    sucesso: string;
    erro: string;
    aviso: string;
  };
}

// Paleta base compartilhada
const paletaRisco = {
  riscoBaixo: '#22c55e',   // verde
  riscoMedio: '#eab308',   // amarelo
  riscoAlto: '#f97316',    // laranja
  riscoCritico: '#ef4444', // vermelho
};

export const temaEscuro: Tema = {
  modo: 'escuro',
  cores: {
    fundo: '#0a0e1a',
    fundoSecundario: '#111827',
    superficie: '#151c2e',
    superficieElevada: '#1e293b',
    primaria: '#4ade80',
    primariaEscura: '#22c55e',
    secundaria: '#38bdf8',
    texto: '#e2e8f0',
    textoSecundario: '#94a3b8',
    textoTerciario: '#64748b',
    borda: '#1e293b',
    ...paletaRisco,
    sucesso: '#4ade80',
    erro: '#ef4444',
    aviso: '#eab308',
  },
};

export const temaClaro: Tema = {
  modo: 'claro',
  cores: {
    fundo: '#f8fafc',
    fundoSecundario: '#f1f5f9',
    superficie: '#ffffff',
    superficieElevada: '#ffffff',
    primaria: '#16a34a',
    primariaEscura: '#15803d',
    secundaria: '#0284c7',
    texto: '#0f172a',
    textoSecundario: '#475569',
    textoTerciario: '#94a3b8',
    borda: '#e2e8f0',
    ...paletaRisco,
    sucesso: '#16a34a',
    erro: '#dc2626',
    aviso: '#ca8a04',
  },
};

// Espaçamentos consistentes
export const espacamento = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Raios de borda
export const raio = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

// Tipografia
export const tipografia = {
  titulo: { fontSize: 28, fontWeight: '800' as const },
  subtitulo: { fontSize: 20, fontWeight: '700' as const },
  secao: { fontSize: 16, fontWeight: '600' as const },
  corpo: { fontSize: 14, fontWeight: '400' as const },
  pequeno: { fontSize: 12, fontWeight: '400' as const },
  mono: { fontSize: 13, fontWeight: '500' as const },
};

/** Retorna a cor correspondente a um nível de risco */
export function corDoRisco(nivel: string, tema: Tema): string {
  switch (nivel) {
    case 'BAIXO': return tema.cores.riscoBaixo;
    case 'MEDIO': return tema.cores.riscoMedio;
    case 'ALTO': return tema.cores.riscoAlto;
    case 'CRITICO': return tema.cores.riscoCritico;
    default: return tema.cores.textoSecundario;
  }
}
