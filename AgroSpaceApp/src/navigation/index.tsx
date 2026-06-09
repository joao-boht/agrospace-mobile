import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '@/contexts/TemaContext';
import { FazendaComClima } from '@/types';

import { HomeScreen } from '@/screens/HomeScreen';
import { ListagemScreen } from '@/screens/ListagemScreen';
import { FavoritosScreen } from '@/screens/FavoritosScreen';
import { ConfiguracoesScreen } from '@/screens/ConfiguracoesScreen';
import { DetalheFazendaScreen } from '@/screens/DetalheFazendaScreen';

// ============================================================
// Navegação - Bottom Tabs + Native Stack
// Demonstra: navegação tipada, parâmetros entre telas
// ============================================================

// Tipagem das rotas (parâmetros de cada tela)
export type RootStackParamList = {
  Tabs: undefined;
  DetalheFazenda: { fazenda: FazendaComClima };
};

export type TabParamList = {
  Home: undefined;
  Listagem: undefined;
  Favoritos: undefined;
  Configuracoes: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function TabNavigator() {
  const { tema } = useTema();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: tema.cores.primaria,
        tabBarInactiveTintColor: tema.cores.textoTerciario,
        tabBarStyle: {
          backgroundColor: tema.cores.superficie,
          borderTopColor: tema.cores.borda,
          paddingTop: 6,
          height: 60,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ color, size }) => {
          let nome: keyof typeof Ionicons.glyphMap = 'home';
          if (route.name === 'Home') nome = 'home';
          else if (route.name === 'Listagem') nome = 'list';
          else if (route.name === 'Favoritos') nome = 'star';
          else if (route.name === 'Configuracoes') nome = 'settings';
          return <Ionicons name={nome} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Início' }} />
      <Tab.Screen name="Listagem" component={ListagemScreen} options={{ title: 'Fazendas' }} />
      <Tab.Screen name="Favoritos" component={FavoritosScreen} options={{ title: 'Favoritos' }} />
      <Tab.Screen name="Configuracoes" component={ConfiguracoesScreen} options={{ title: 'Ajustes' }} />
    </Tab.Navigator>
  );
}

export function Navegacao() {
  const { tema } = useTema();

  // Tema de navegação sincronizado com o tema do app
  const navTheme = {
    ...(tema.modo === 'escuro' ? DarkTheme : DefaultTheme),
    colors: {
      ...(tema.modo === 'escuro' ? DarkTheme.colors : DefaultTheme.colors),
      background: tema.cores.fundo,
      card: tema.cores.superficie,
      text: tema.cores.texto,
      primary: tema.cores.primaria,
      border: tema.cores.borda,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Tabs" component={TabNavigator} />
        <Stack.Screen
          name="DetalheFazenda"
          component={DetalheFazendaScreen}
          options={{ animation: 'slide_from_right' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
