import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Tattooer } from '../types';
import { styleLabels } from '../data/mockData';
import { theme } from '../utils/theme';
import Button from '../components/Button';

interface TattooerDetailScreenProps {
  tattooer: Tattooer;
  onBack?: () => void;
  onBook?: () => void;
}

export default function TattooerDetailScreen({
  tattooer,
  onBack,
  onBook,
}: TattooerDetailScreenProps) {

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Text key={i}>⭐</Text>);
    }
    if (hasHalfStar) {
      stars.push(<Text key="half">✨</Text>);
    }
    return stars;
  };

  const getServiceTypeLabel = () => {
    if (tattooer.serviceType === 'studio') return 'Estúdio';
    if (tattooer.serviceType === 'mobile') return 'Móvel';
    return 'Estúdio e Móvel';
  };

  return (
    <View style={styles.container}>
      {/* Header Fixo */}
      <View style={styles.header}>
        {onBack && (
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>← Voltar</Text>
          </TouchableOpacity>
        )}
        
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{tattooer.name[0]}</Text>
            {tattooer.verified && (
              <View style={styles.verifiedBadge}>
                <Text style={styles.verifiedText}>✓</Text>
              </View>
            )}
          </View>
          <Text style={styles.name}>{tattooer.name}</Text>
          <View style={styles.ratingRow}>
            <View style={styles.stars}>{renderStars(tattooer.rating)}</View>
            <Text style={styles.ratingText}>
              {tattooer.rating.toFixed(1)} ({tattooer.totalReviews} avaliações)
            </Text>
          </View>
        </View>
      </View>

      {/* Conteúdo Scrollável */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >

        {/* Bio */}
        {tattooer.bio && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Sobre</Text>
            <Text style={styles.bio}>{tattooer.bio}</Text>
          </View>
        )}

        {/* Estilos */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Estilos que Trabalha</Text>
          <View style={styles.stylesContainer}>
            {tattooer.styles.map((style) => (
              <View key={style} style={styles.styleTag}>
                <Text style={styles.styleText}>{styleLabels[style]}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Informações */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informações</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Preço médio:</Text>
            <Text style={styles.infoValue}>R$ {tattooer.averagePrice}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Tipo de atendimento:</Text>
            <Text style={styles.infoValue}>{getServiceTypeLabel()}</Text>
          </View>
          {tattooer.studioAddress && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Endereço:</Text>
              <Text style={styles.infoValue}>
                {tattooer.studioAddress.street}, {tattooer.studioAddress.city} - {tattooer.studioAddress.state}
              </Text>
            </View>
          )}
        </View>

        {/* Portfólio */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Portfólio</Text>
          {tattooer.portfolio.length > 0 ? (
            <Text style={styles.portfolioPlaceholder}>
              {tattooer.portfolio.length} foto(s) no portfólio
            </Text>
          ) : (
            <Text style={styles.portfolioPlaceholder}>
              Nenhuma foto no portfólio ainda
            </Text>
          )}
        </View>
      </ScrollView>

      {/* Footer com botão de agendar */}
      <View style={styles.footer}>
        <Button
          title="Agendar Sessão"
          onPress={onBook || (() => {})}
          variant="primary"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: theme.colors.surface,
    padding: 20,
    paddingTop: 50,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    zIndex: 10,
  },
  backButton: {
    marginBottom: 16,
  },
  backButtonText: {
    fontSize: 16,
    color: theme.colors.primary,
    fontWeight: '500',
  },
  profileHeader: {
    alignItems: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: theme.colors.success,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  verifiedText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stars: {
    flexDirection: 'row',
    marginRight: 8,
  },
  ratingText: {
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  section: {
    backgroundColor: theme.colors.surface,
    padding: 20,
    marginTop: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: theme.colors.border,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 12,
  },
  bio: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    lineHeight: 24,
  },
  stylesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  styleTag: {
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  styleText: {
    fontSize: 14,
    color: theme.colors.primary,
    fontWeight: '500',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  infoLabel: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    flex: 1,
  },
  infoValue: {
    fontSize: 16,
    color: theme.colors.text,
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
  },
  portfolioPlaceholder: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
  },
  footer: {
    backgroundColor: theme.colors.surface,
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
});

