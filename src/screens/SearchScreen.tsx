import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { mockTattooers, styleLabels } from '../data/mockData';
import MapView from '../components/MapView';
import { TattooStyle, Tattooer } from '../types';
import { theme } from '../utils/theme';

interface SearchScreenProps {
  onTattooerPress?: (tattooer: Tattooer) => void;
}

export default function SearchScreen({ onTattooerPress }: SearchScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<TattooStyle | null>(null);

  const filteredTattooers = useMemo(() => {
    let filtered = [...mockTattooers];

    // Filtrar por busca de texto
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (tattooer) =>
          tattooer.name.toLowerCase().includes(query) ||
          tattooer.bio?.toLowerCase().includes(query) ||
          tattooer.styles.some((style) =>
            styleLabels[style].toLowerCase().includes(query)
          )
      );
    }

    // Filtrar por estilo
    if (selectedStyle) {
      filtered = filtered.filter((tattooer) =>
        tattooer.styles.includes(selectedStyle)
      );
    }

    return filtered;
  }, [searchQuery, selectedStyle]);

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
        <Text style={styles.title}>Buscar</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar tatuadores, estilos..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
      </View>

      {/* Filtros Fixos */}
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
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Mapa */}
        {filteredTattooers.length > 0 ? (
          <MapView
            tattooers={filteredTattooers}
            onMarkerPress={onTattooerPress}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Nenhum tatuador encontrado
            </Text>
            <Text style={styles.emptySubtext}>
              Tente ajustar os filtros ou a busca
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    zIndex: 10,
  },
  filters: {
    backgroundColor: theme.colors.surface,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    zIndex: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    color: '#000',
  },
  scrollView: {
    flex: 1,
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
  results: {
    padding: 20,
  },
  resultsCount: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 16,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
});

