// ============================================================
// Tipos do domínio AgroSpace
// Demonstra: interfaces, types, generics, tipagem forte
// ============================================================

/** Tipo de cultura agrícola suportada */
export type TipoCultura = 'soja' | 'milho' | 'cafe';

/** Níveis de risco climático */
export type NivelRisco = 'BAIXO' | 'MEDIO' | 'ALTO' | 'CRITICO';

/** Tipos de alerta climático */
export type TipoAlerta = 'SECA' | 'GEADA' | 'CALOR_EXTREMO' | 'EXCESSO_CHUVA' | 'VENTO_FORTE';

/** Representa uma fazenda monitorada */
export interface Fazenda {
  id: number;
  nome: string;
  latitude: number;
  longitude: number;
  areaHectares: number;
  cultura: TipoCultura;
  cidade: string;
  estado: string;
}

/** Leitura climática de uma fazenda (dados de satélite) */
export interface DadosClimaticos {
  fazendaId: number;
  temperatura: number;      // °C
  umidade: number;          // %
  precipitacao: number;     // mm
  irradiacaoSolar: number;  // kWh/m²
  atualizadoEm: string;     // ISO timestamp
}

/** Alerta climático gerado para uma fazenda */
export interface Alerta {
  id: number;
  fazendaId: number;
  fazendaNome: string;
  tipo: TipoAlerta;
  nivel: NivelRisco;
  mensagem: string;
  recomendacao: string;
  dataHora: string;         // ISO timestamp
  lido: boolean;
}

/** Item com dados consolidados para exibição no dashboard/listagem */
export interface FazendaComClima extends Fazenda {
  clima?: DadosClimaticos;
  nivelRiscoAtual?: NivelRisco;
}

/** Resposta genérica da API - demonstra GENERICS */
export interface ApiResponse<T> {
  sucesso: boolean;
  dados: T | null;
  mensagem?: string;
  origem: 'NASA_POWER' | 'API_CSHARP' | 'MOCK';
}

/** Opções de ordenação para listagens */
export type CampoOrdenacao = 'nome' | 'risco' | 'temperatura' | 'area';
export type DirecaoOrdenacao = 'asc' | 'desc';

/** Filtros aplicáveis à listagem de fazendas */
export interface FiltrosListagem {
  busca: string;
  cultura: TipoCultura | 'todas';
  nivelRisco: NivelRisco | 'todos';
  ordenarPor: CampoOrdenacao;
  direcao: DirecaoOrdenacao;
}

/** Tema visual (claro/escuro/automático) */
export type ModoTema = 'claro' | 'escuro' | 'auto';

/** Preferências do usuário persistidas localmente */
export interface PreferenciasUsuario {
  modoTema: ModoTema;
  notificacoesAtivas: boolean;
  nivelMinimoNotificacao: NivelRisco;
}
