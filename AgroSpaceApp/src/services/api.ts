import axios, { AxiosInstance } from 'axios';
import {
  Fazenda,
  DadosClimaticos,
  ApiResponse,
  NivelRisco,
  TipoCultura,
  Alerta,
} from '@/types';
import { FAZENDAS_MOCK } from './dadosMock';

// ============================================================
// Service Layer - centraliza todo o consumo de APIs externas
// Demonstra: Axios, interceptors, tratamento de erro, generics,
// loading states, Service Layer pattern
// ============================================================

// URL da API C# (.NET) - ajuste para o IP da sua máquina ao testar com backend real
const URL_API_CSHARP = 'http://localhost:5000/api';

// Cliente Axios para a NASA POWER (sempre funciona, API pública)
const nasaClient: AxiosInstance = axios.create({
  baseURL: 'https://power.larc.nasa.gov/api/temporal/daily/point',
  timeout: 15000,
});

// Cliente Axios para a API C# do AgroSpace
const apiClient: AxiosInstance = axios.create({
  baseURL: URL_API_CSHARP,
  timeout: 5000,
  headers: { 'Content-Type': 'application/json' },
});

// Interceptor de request - adiciona log (e poderia adicionar JWT aqui)
apiClient.interceptors.request.use(
  (config) => {
    console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (erro) => Promise.reject(erro)
);

// Interceptor de response - tratamento centralizado de erro
apiClient.interceptors.response.use(
  (resposta) => resposta,
  (erro) => {
    if (erro.response) {
      console.warn(`[API] Erro ${erro.response.status}: ${erro.config?.url}`);
    } else {
      console.warn('[API] Backend C# indisponível - usando dados mock');
    }
    return Promise.reject(erro);
  }
);

// ============================================================
// FAZENDAS - tenta API C#, cai para mock se falhar
// ============================================================

export async function buscarFazendas(): Promise<ApiResponse<Fazenda[]>> {
  try {
    const { data } = await apiClient.get<Fazenda[]>('/fazendas');
    return { sucesso: true, dados: data, origem: 'API_CSHARP' };
  } catch {
    // Fallback: usa dados mock (garante app funcional sem backend)
    return {
      sucesso: true,
      dados: FAZENDAS_MOCK,
      origem: 'MOCK',
      mensagem: 'Backend indisponível — exibindo dados de demonstração',
    };
  }
}

// ============================================================
// CLIMA - consome NASA POWER (dados reais de satélite)
// ============================================================

/** Formata data como AAAAMMDD exigido pela NASA POWER */
function formatarDataNasa(data: Date): string {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${ano}${mes}${dia}`;
}

/**
 * Busca dados climáticos reais da NASA POWER para uma fazenda.
 * Endpoint público de satélite - sempre disponível.
 */
export async function buscarClima(fazenda: Fazenda): Promise<ApiResponse<DadosClimaticos>> {
  try {
    // Pega dados dos últimos 7 dias
    const hoje = new Date();
    const seteDiasAtras = new Date();
    seteDiasAtras.setDate(hoje.getDate() - 8);
    const ontem = new Date();
    ontem.setDate(hoje.getDate() - 1);

    const { data } = await nasaClient.get('', {
      params: {
        parameters: 'T2M,RH2M,PRECTOTCORR,ALLSKY_SFC_SW_DWN',
        community: 'AG',
        longitude: fazenda.longitude,
        latitude: fazenda.latitude,
        start: formatarDataNasa(seteDiasAtras),
        end: formatarDataNasa(ontem),
        format: 'JSON',
      },
    });

    const params = data?.properties?.parameter;
    if (!params) throw new Error('Resposta NASA sem dados');

    // Pega o valor mais recente disponível de cada parâmetro
    const ultimoValor = (obj: Record<string, number>): number => {
      const valores = Object.values(obj).filter((v) => v !== -999);
      return valores.length ? valores[valores.length - 1] : 0;
    };

    const clima: DadosClimaticos = {
      fazendaId: fazenda.id,
      temperatura: Number(ultimoValor(params.T2M).toFixed(1)),
      umidade: Number(ultimoValor(params.RH2M).toFixed(1)),
      precipitacao: Number(ultimoValor(params.PRECTOTCORR).toFixed(1)),
      irradiacaoSolar: Number(ultimoValor(params.ALLSKY_SFC_SW_DWN).toFixed(1)),
      atualizadoEm: new Date().toISOString(),
    };

    return { sucesso: true, dados: clima, origem: 'NASA_POWER' };
  } catch {
    // Fallback: gera dado plausível para não quebrar o app
    const climaMock: DadosClimaticos = {
      fazendaId: fazenda.id,
      temperatura: Number((18 + Math.random() * 14).toFixed(1)),
      umidade: Number((50 + Math.random() * 40).toFixed(1)),
      precipitacao: Number((Math.random() * 8).toFixed(1)),
      irradiacaoSolar: Number((3 + Math.random() * 4).toFixed(1)),
      atualizadoEm: new Date().toISOString(),
    };
    return {
      sucesso: true,
      dados: climaMock,
      origem: 'MOCK',
      mensagem: 'NASA POWER indisponível — dados simulados',
    };
  }
}

// ============================================================
// CÁLCULO DE RISCO - mesma lógica da API C# (regras por cultura)
// ============================================================

export function calcularRisco(cultura: TipoCultura, clima: DadosClimaticos): NivelRisco {
  const { temperatura: t, precipitacao: p } = clima;

  switch (cultura) {
    case 'soja':
      if (t < 5) return 'CRITICO';
      if (t > 35 && p < 1) return 'ALTO';
      if (p < 1.5) return 'MEDIO';
      if (t < 20 || t > 30 || p < 3.5) return 'MEDIO';
      return 'BAIXO';
    case 'milho':
      if (p < 0.5 && t > 30) return 'CRITICO';
      if (t < 10) return 'ALTO';
      if (p < 2 || t > 35) return 'MEDIO';
      if (t < 18 || t > 32 || p < 4) return 'MEDIO';
      return 'BAIXO';
    case 'cafe':
      if (t < 4) return 'CRITICO';
      if (t > 30) return 'ALTO';
      if (p < 1) return 'ALTO';
      if (t < 18 || t > 24 || p < 4.5) return 'MEDIO';
      return 'BAIXO';
    default:
      return 'BAIXO';
  }
}

// ============================================================
// ALERTAS - gera alertas a partir do risco calculado
// ============================================================

export function gerarAlerta(fazenda: Fazenda, clima: DadosClimaticos, nivel: NivelRisco): Alerta | null {
  if (nivel === 'BAIXO') return null;

  let tipo: Alerta['tipo'] = 'SECA';
  let mensagem = '';
  let recomendacao = '';

  if (clima.temperatura < 5) {
    tipo = 'GEADA';
    mensagem = `Risco de geada em ${fazenda.nome}. Temperatura: ${clima.temperatura}°C`;
    recomendacao = 'Considere irrigação por aspersão na madrugada e proteção das mudas.';
  } else if (clima.temperatura > 35) {
    tipo = 'CALOR_EXTREMO';
    mensagem = `Calor extremo em ${fazenda.nome}. Temperatura: ${clima.temperatura}°C`;
    recomendacao = 'Aumente a irrigação no início da manhã e fim da tarde.';
  } else if (clima.precipitacao < 1) {
    tipo = 'SECA';
    mensagem = `Risco de seca em ${fazenda.nome}. Precipitação: ${clima.precipitacao}mm`;
    recomendacao = 'Ative o sistema de irrigação e monitore os próximos dias.';
  } else if (clima.precipitacao > 50) {
    tipo = 'EXCESSO_CHUVA';
    mensagem = `Excesso de chuva em ${fazenda.nome}. Precipitação: ${clima.precipitacao}mm`;
    recomendacao = 'Verifique a drenagem e o risco de fungos.';
  } else {
    mensagem = `Condições de atenção em ${fazenda.nome}.`;
    recomendacao = 'Acompanhe a evolução do clima nos próximos dias.';
  }

  return {
    id: Date.now() + fazenda.id,
    fazendaId: fazenda.id,
    fazendaNome: fazenda.nome,
    tipo,
    nivel,
    mensagem,
    recomendacao,
    dataHora: new Date().toISOString(),
    lido: false,
  };
}
