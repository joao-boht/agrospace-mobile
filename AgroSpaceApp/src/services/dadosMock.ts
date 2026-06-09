import { Fazenda } from '@/types';

// ============================================================
// Dados mock de fazendas - simulam o retorno da API C# (.NET)
// Coordenadas reais de regiões agrícolas brasileiras
// Usados como fallback quando a API backend não está disponível
// ============================================================

export const FAZENDAS_MOCK: Fazenda[] = [
  {
    id: 1,
    nome: 'Fazenda Boa Esperança',
    latitude: -12.55,
    longitude: -55.71,
    areaHectares: 850,
    cultura: 'soja',
    cidade: 'Sorriso',
    estado: 'MT',
  },
  {
    id: 2,
    nome: 'Sítio Serra Azul',
    latitude: -28.29,
    longitude: -49.93,
    areaHectares: 120,
    cultura: 'cafe',
    cidade: 'São Joaquim',
    estado: 'SC',
  },
  {
    id: 3,
    nome: 'Fazenda Vale Verde',
    latitude: -9.39,
    longitude: -40.50,
    areaHectares: 430,
    cultura: 'milho',
    cidade: 'Petrolina',
    estado: 'PE',
  },
  {
    id: 4,
    nome: 'Agropecuária Horizonte',
    latitude: -24.95,
    longitude: -53.46,
    areaHectares: 670,
    cultura: 'milho',
    cidade: 'Cascavel',
    estado: 'PR',
  },
  {
    id: 5,
    nome: 'Fazenda Montanha',
    latitude: -18.94,
    longitude: -46.99,
    areaHectares: 290,
    cultura: 'cafe',
    cidade: 'Patrocínio',
    estado: 'MG',
  },
  {
    id: 6,
    nome: 'Estância do Sol',
    latitude: -14.86,
    longitude: -40.83,
    areaHectares: 510,
    cultura: 'cafe',
    cidade: 'Vitória da Conquista',
    estado: 'BA',
  },
  {
    id: 7,
    nome: 'Fazenda Cerrado Novo',
    latitude: -16.68,
    longitude: -49.25,
    areaHectares: 1200,
    cultura: 'soja',
    cidade: 'Goiânia',
    estado: 'GO',
  },
  {
    id: 8,
    nome: 'Sítio Recanto',
    latitude: -21.17,
    longitude: -47.81,
    areaHectares: 95,
    cultura: 'cafe',
    cidade: 'Ribeirão Preto',
    estado: 'SP',
  },
];
