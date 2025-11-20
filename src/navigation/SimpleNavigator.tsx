import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, BackHandler } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import ChatScreen from '../screens/ChatScreen';
import ProfileScreen from '../screens/ProfileScreen';
import TattooerDetailScreen from '../screens/TattooerDetailScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import { Tattooer } from '../types';
import { theme } from '../utils/theme';

type Screen = 'Home' | 'Search' | 'Chat' | 'Profile' | 'TattooerDetail' | 'Login' | 'Register';

export default function SimpleNavigator() {
  const { isAuthenticated, isLoading } = useAuth();
  const [currentScreen, setCurrentScreen] = useState<Screen>('Login');
  const [selectedTattooer, setSelectedTattooer] = useState<Tattooer | null>(null);

  const navigateToDetail = (tattooer: Tattooer) => {
    setSelectedTattooer(tattooer);
    setCurrentScreen('TattooerDetail');
  };

  const navigateBack = useCallback(() => {
    setCurrentScreen('Home');
    setSelectedTattooer(null);
  }, []);

  // Ajustar tela quando autenticação mudar
  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated && (currentScreen === 'Login' || currentScreen === 'Register')) {
        setCurrentScreen('Home');
      } else if (!isAuthenticated) {
        setCurrentScreen('Login');
      }
    }
  }, [isAuthenticated, isLoading]);

  // Gerenciar botão de voltar do sistema
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      // Se não estiver autenticado, gerenciar telas de auth
      if (!isAuthenticated) {
        if (currentScreen === 'Register') {
          setCurrentScreen('Login');
          return true; // Previne fechar o app
        }
        // Na tela de Login, permite fechar o app
        return false;
      }

      // Se estiver autenticado
      // Se estiver na tela de detalhes, volta para Home
      if (currentScreen === 'TattooerDetail') {
        navigateBack();
        return true; // Previne fechar o app
      }

      // Se estiver na Home, permite fechar o app
      if (currentScreen === 'Home') {
        return false; // Permite comportamento padrão (fechar app)
      }

      // Para qualquer outra tela (Search, Chat, Profile), volta para Home
      setCurrentScreen('Home');
      return true; // Previne fechar o app
    });

    return () => backHandler.remove();
  }, [currentScreen, isAuthenticated, navigateBack]);

  // Se estiver carregando, mostrar loading
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  // Se não estiver autenticado, mostrar telas de auth
  if (!isAuthenticated) {
    if (currentScreen === 'Register') {
      return <RegisterScreen onNavigateToLogin={() => setCurrentScreen('Login')} />;
    }
    return <LoginScreen onNavigateToRegister={() => setCurrentScreen('Register')} />;
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Home':
        return <HomeScreen onTattooerPress={navigateToDetail} />;
      case 'Search':
        return <SearchScreen onTattooerPress={navigateToDetail} />;
      case 'Chat':
        return <ChatScreen />;
      case 'Profile':
        return <ProfileScreen />;
      case 'TattooerDetail':
        return selectedTattooer ? (
          <TattooerDetailScreen
            tattooer={selectedTattooer}
            onBack={navigateBack}
            onBook={() => {
              // TODO: Implementar agendamento
              console.log('Agendar com:', selectedTattooer.name);
            }}
          />
        ) : null;
      default:
        return <HomeScreen onTattooerPress={navigateToDetail} />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>{renderScreen()}</View>
      
      {currentScreen !== 'TattooerDetail' && (
        <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, currentScreen === 'Home' && styles.tabActive]}
          onPress={() => setCurrentScreen('Home')}
        >
          <Text style={[styles.tabIcon, currentScreen === 'Home' && styles.tabIconActive]}>
            🏠
          </Text>
          <Text style={[styles.tabLabel, currentScreen === 'Home' && styles.tabLabelActive]}>
            Início
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, currentScreen === 'Search' && styles.tabActive]}
          onPress={() => setCurrentScreen('Search')}
        >
          <Text style={[styles.tabIcon, currentScreen === 'Search' && styles.tabIconActive]}>
            🔍
          </Text>
          <Text style={[styles.tabLabel, currentScreen === 'Search' && styles.tabLabelActive]}>
            Buscar
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, currentScreen === 'Chat' && styles.tabActive]}
          onPress={() => setCurrentScreen('Chat')}
        >
          <Text style={[styles.tabIcon, currentScreen === 'Chat' && styles.tabIconActive]}>
            💬
          </Text>
          <Text style={[styles.tabLabel, currentScreen === 'Chat' && styles.tabLabelActive]}>
            Chat
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, currentScreen === 'Profile' && styles.tabActive]}
          onPress={() => setCurrentScreen('Profile')}
        >
          <Text style={[styles.tabIcon, currentScreen === 'Profile' && styles.tabIconActive]}>
            👤
          </Text>
          <Text style={[styles.tabLabel, currentScreen === 'Profile' && styles.tabLabelActive]}>
            Perfil
          </Text>
        </TouchableOpacity>
      </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingTop: 8,
    paddingBottom: 8,
    height: 70,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  tabActive: {
    // Estilo para tab ativa se necessário
  },
  tabIcon: {
    fontSize: 24,
    marginBottom: 4,
    opacity: 0.6,
  },
  tabIconActive: {
    opacity: 1,
  },
  tabLabel: {
    fontSize: 12,
    color: '#999',
  },
  tabLabelActive: {
    color: '#6200ee',
    fontWeight: '600',
  },
});

