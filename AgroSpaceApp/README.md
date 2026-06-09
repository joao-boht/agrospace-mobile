# AgroSpace Mobile

> Aplicativo móvel do **AgroSpace** — monitoramento agrícola por satélite. Consome dados climáticos reais da **NASA POWER** e da **API .NET** do projeto para gerar alertas de risco climático para produtores rurais.

---

## Integrante

| Nome | RM |
|------|----|
| João Boht | 558690 |

---

## Sobre o App

O AgroSpace Mobile permite que produtores rurais monitorem suas fazendas, recebam alertas de risco climático e acompanhem dados meteorológicos derivados de satélite — tudo numa interface simples e acessível, com suporte a tema claro e escuro.

### Telas

| Tela | Função |
|------|--------|
| **Início (Home)** | Dashboard com indicadores, fazendas em risco e resumo |
| **Fazendas (Listagem)** | Lista completa com busca, filtros por cultura e ordenação |
| **Detalhe** | Dados climáticos completos + alerta + informações da fazenda |
| **Favoritos** | Fazendas salvas + histórico recente de consultas |
| **Ajustes (Configurações)** | Tema (claro/escuro/auto), notificações e perfil |

---

## Tecnologias

| Categoria | Tecnologia |
|-----------|-----------|
| Framework | React Native + Expo SDK 51 |
| Linguagem | TypeScript |
| Navegação | React Navigation (Bottom Tabs + Native Stack) |
| Estado global | Context API (Tema + Favoritos) |
| Persistência | AsyncStorage |
| HTTP | Axios (com interceptors) |
| Ícones | @expo/vector-icons (Ionicons) |
| API de dados | NASA POWER (real) + API .NET AgroSpace |

>  **Nota sobre a versão do Expo:** O briefing mencionava "Expo SDK 55", mas a versão estável mais recente disponível é a **SDK 51/52**. O projeto usa **SDK 51** (LTS, estável). Quando o SDK 55 for lançado, basta atualizar a versão no `package.json` e rodar `npx expo install --fix`.

---

## Arquitetura

```
AgroSpaceApp/
├── App.tsx                      # Raiz: providers + navegação
├── src/
│   ├── components/              # Componentes reutilizáveis
│   │   ├── BadgeRisco.tsx       # Badge colorido de nível de risco
│   │   ├── CardFazenda.tsx      # Card de fazenda com favorito
│   │   └── Feedback.tsx         # Loading, Skeleton, EstadoVazio
│   ├── contexts/                # Estado global (Context API)
│   │   ├── TemaContext.tsx      # Tema claro/escuro/auto
│   │   └── FavoritosContext.tsx # Lista de favoritos
│   ├── hooks/                   # Custom hooks
│   │   └── useFazendas.ts       # Busca fazendas + clima
│   ├── navigation/              # Navegação tipada
│   │   └── index.tsx            # Tabs + Stack
│   ├── screens/                 # Telas do app
│   │   ├── HomeScreen.tsx
│   │   ├── ListagemScreen.tsx
│   │   ├── DetalheFazendaScreen.tsx
│   │   ├── FavoritosScreen.tsx
│   │   └── ConfiguracoesScreen.tsx
│   ├── services/                # Service Layer
│   │   ├── api.ts               # NASA POWER + API C# + lógica de risco
│   │   └── dadosMock.ts         # Fazendas mock (fallback)
│   ├── storage/                 # Persistência local
│   │   └── index.ts             # Wrapper do AsyncStorage
│   ├── theme/                   # Design system
│   │   └── index.ts             # Cores, espaçamentos, tipografia
│   ├── types/                   # Tipos TypeScript
│   │   └── index.ts             # Interfaces, types, generics
│   └── utils/                   # Funções utilitárias
│       └── index.ts
└── assets/                      # Ícones e splash
```

### Padrões aplicados

- **Service Layer:** todo acesso a API isolado em `services/api.ts`
- **Custom Hooks:** lógica de busca encapsulada em `useFazendas`
- **Context API:** estado global de tema e favoritos
- **Componentização:** componentes reutilizáveis e tipados
- **Tipagem forte:** TypeScript strict em todo o projeto

---

## Consumo de API (estratégia dupla)

O app usa uma estratégia robusta de **dupla fonte com fallback**:

1. **NASA POWER (principal):** API pública real de satélite. Busca temperatura, umidade, precipitação e irradiação solar por coordenada geográfica. **Sempre funciona** — garante o app operacional na demonstração.

2. **API .NET AgroSpace (opcional):** o Service Layer tenta buscar as fazendas da API C# em `http://localhost:5000/api`. Se o backend não estiver rodando, cai automaticamente para dados mock — **sem quebrar o app**.

```typescript
// O app indica de onde vieram os dados:
// "● Dados ao vivo da NASA POWER"  ou  "● Dados de demonstração"
```

> Para conectar à API .NET real, rode o backend (projeto C#) e ajuste `URL_API_CSHARP` em `src/services/api.ts` com o IP da sua máquina (ex.: `http://192.168.0.10:5000/api`).

---

## Como Executar

### Pré-requisitos
- Node.js 18+
- App **Expo Go** no celular (Android/iOS) OU um emulador

### Passos

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar o Expo
npm start

# 3. Abrir no dispositivo
# - Escaneie o QR code com o app Expo Go (Android) ou Câmera (iOS)
# - Ou pressione 'a' para Android emulador, 'i' para iOS, 'w' para web
```

### Rodar direto em cada plataforma

```bash
npm run android   # Android
npm run ios       # iOS (requer macOS)
npm run web       # Navegador
```

---

## Requisitos do Briefing Atendidos

| Requisito | Status | Onde |
|-----------|--------|------|
| Mínimo 4 telas |  5 telas | `src/screens/` |
| Tela Home/Dashboard |  | `HomeScreen.tsx` |
| Tela de Listagens |  | `ListagemScreen.tsx` |
| Tela de Favoritos |  | `FavoritosScreen.tsx` |
| Tela de Configurações |  | `ConfiguracoesScreen.tsx` |
| Dark mode |  | `TemaContext` + toggle em Ajustes |
| AsyncStorage |  | `storage/index.ts` (favoritos, prefs, histórico) |
| Navegação |  | Bottom Tabs + Stack |
| Consumo de API |  | NASA POWER + API C# |
| Service Layer |  | `services/api.ts` |
| Context API |  | Tema + Favoritos |
| TypeScript |  | Projeto inteiro, strict mode |
| Componentes reutilizáveis |  | `components/` |
| Roda Android/iOS/Web |  | Expo |

---

## Screenshots

> Adicione aqui prints do app rodando (Home, Listagem, Detalhe, Favoritos, Configurações em ambos os temas). Para capturar: rode o app e use o print do emulador ou celular.

| Home | Listagem | Detalhe |
|------|----------|---------|
| _(print aqui)_ | _(print aqui)_ | _(print aqui)_ |

---

## Conexão com ODS

- **ODS 2** — Fome Zero e Agricultura Sustentável
- **ODS 13** — Ação Contra a Mudança Climática

---

## Relação com a Indústria Espacial

O app consome diretamente **dados de satélite da NASA POWER**, levando informação de observação da Terra para a palma da mão do produtor rural — tornando a economia espacial útil e acessível no dia a dia do campo.

---

João Boht — RM 558690 — Global Solution FIAP 2026/1


## Telas do Aplicativo

As capturas abaixo mostram as cinco telas principais do aplicativo:

| Início | Fazendas | Detalhe |
|--------|----------|---------|
| ![Início](screenshots/01_home.png) | ![Fazendas](screenshots/02_fazendas.png) | ![Detalhe](screenshots/03_detalhe.png) |

| Favoritos | Ajustes |
|-----------|---------|
| ![Favoritos](screenshots/04_favoritos.png) | ![Ajustes](screenshots/05_ajustes.png) |

