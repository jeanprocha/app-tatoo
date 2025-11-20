import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { mockTattooers, styleLabels } from '../data/mockData';
import TattooerCardHorizontal from '../components/TattooerCardHorizontal';
import { theme } from '../utils/theme';
import { Tattooer, TattooStyle } from '../types';

interface HomeScreenProps {
  onTattooerPress?: (tattooer: Tattooer) => void;
}

interface CarouselSectionProps {
  title: string;
  subtitle?: string;
  tattooers: Tattooer[];
  onTattooerPress?: (tattooer: Tattooer) => void;
}

function CarouselSection({
  title,
  subtitle,
  tattooers,
  onTattooerPress,
}: CarouselSectionProps) {
  if (tattooers.length === 0) return null;

  return (
    <View style={styles.carouselSection}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>{title}</Text>
          {subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
        </View>
        <Text style={styles.seeAll}>Ver todos</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.carouselContent}
      >
        {tattooers.map((tattooer) => (
          <TattooerCardHorizontal
            key={tattooer.id}
            tattooer={tattooer}
            onPress={() => onTattooerPress?.(tattooer)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

export default function HomeScreen({ onTattooerPress }: HomeScreenProps) {
  const [selectedStyle, setSelectedStyle] = useState<TattooStyle | null>(null);

  // Filtrar tatuadores por estilo selecionado
  const filteredTattooers = useMemo(() => {
    if (!selectedStyle) return mockTattooers;
    return mockTattooers.filter((tattooer) =>
      tattooer.styles.includes(selectedStyle)
    );
  }, [selectedStyle]);

  // Em Destaque - Melhor avaliados
  const featuredTattooers = useMemo(() => {
    return [...filteredTattooers]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 5);
  }, [filteredTattooers]);

  // Próximos de Você - Todos
  const nearbyTattooers = filteredTattooers;

  // Estilo: Fine Line
  const fineLineTattooers = useMemo(() => {
    return filteredTattooers.filter((t) => t.styles.includes('fine-line'));
  }, [filteredTattooers]);

  // Estilo: Realismo
  const realismTattooers = useMemo(() => {
    return filteredTattooers.filter((t) => t.styles.includes('realism'));
  }, [filteredTattooers]);

  // Estilo: Old School
  const oldSchoolTattooers = useMemo(() => {
    return filteredTattooers.filter((t) => t.styles.includes('old-school'));
  }, [filteredTattooers]);

  // Tatuadores Móveis
  const mobileTattooers = useMemo(() => {
    return filteredTattooers.filter(
      (t) => t.serviceType === 'mobile' || t.serviceType === 'both'
    );
  }, [filteredTattooers]);

  // Melhor Custo-Benefício (avaliação alta e preço médio)
  const bestValueTattooers = useMemo(() => {
    return [...filteredTattooers]
      .sort((a, b) => {
        const valueA = a.rating / (a.averagePrice / 100);
        const valueB = b.rating / (b.averagePrice / 100);
        return valueB - valueA;
      })
      .slice(0, 5);
  }, [filteredTattooers]);

  const allStyles: TattooStyle[] = [
    'old-school',
    'maori',
    'fine-line',
    'realism',
    'geometric',
    'watercolor',
    'japanese',
    'tribal',
    'minimalist',
  ];

  return (
    <View style={styles.container}>
      {/* Header Fixo */}
      <View style={styles.header}>
        <Text style={styles.title}>Tattoo App</Text>
        <Text style={styles.subtitle}>Encontre o tatuador perfeito</Text>
      </View>

      {/* Filtros por Estilo - Fixo */}
      <View style={styles.filters}>
        <Text style={styles.filtersTitle}>Filtros por Estilo</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterChips}
        >
          {allStyles.map((style) => (
            <TouchableOpacity
              key={style}
              style={[
                styles.chip,
                selectedStyle === style && styles.chipActive,
              ]}
              onPress={() =>
                setSelectedStyle(selectedStyle === style ? null : style)
              }
            >
              <Text
                style={[
                  styles.chipText,
                  selectedStyle === style && styles.chipTextActive,
                ]}
              >
                {styleLabels[style]}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Conteúdo Scrollável */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Carrosséis */}
        <CarouselSection
          title="⭐ Em Destaque"
          subtitle="Os mais bem avaliados"
          tattooers={featuredTattooers}
          onTattooerPress={onTattooerPress}
        />

        <CarouselSection
          title="📍 Próximos de Você"
          subtitle="Tatuadores na sua região"
          tattooers={nearbyTattooers}
          onTattooerPress={onTattooerPress}
        />

        <CarouselSection
          title="✨ Fine Line"
          subtitle="Linhas delicadas e minimalistas"
          tattooers={fineLineTattooers}
          onTattooerPress={onTattooerPress}
        />

        <CarouselSection
          title="🎨 Realismo"
          subtitle="Arte realista e detalhada"
          tattooers={realismTattooers}
          onTattooerPress={onTattooerPress}
        />

        <CarouselSection
          title="🏴 Old School"
          subtitle="Estilo clássico e tradicional"
          tattooers={oldSchoolTattooers}
          onTattooerPress={onTattooerPress}
        />

        <CarouselSection
          title="🚗 Atendimento Móvel"
          subtitle="Tatuadores que vão até você"
          tattooers={mobileTattooers}
          onTattooerPress={onTattooerPress}
        />

        <CarouselSection
          title="💰 Melhor Custo-Benefício"
          subtitle="Ótima qualidade pelo melhor preço"
          tattooers={bestValueTattooers}
          onTattooerPress={onTattooerPress}
        />
      </ScrollView>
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
    padding: 16,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    zIndex: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 13,
    color: theme.colors.textSecondary,
  },
  filters: {
    backgroundColor: theme.colors.surface,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    zIndex: 10,
  },
  filtersTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 10,
  },
  filterChips: {
    paddingRight: 16,
  },
  chip: {
    backgroundColor: '#e0e0e0',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: theme.colors.primary,
  },
  chipText: {
    fontSize: 13,
    color: theme.colors.text,
    fontWeight: '500',
  },
  chipTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  carouselSection: {
    marginTop: 20,
    marginBottom: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 1,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
  seeAll: {
    fontSize: 13,
    color: theme.colors.primary,
    fontWeight: '600',
    marginTop: 2,
  },
  carouselContent: {
    paddingHorizontal: 16,
    paddingRight: 6,
  },
});

