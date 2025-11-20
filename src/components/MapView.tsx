import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Tattooer } from '../types';
import { theme } from '../utils/theme';

interface MapViewProps {
  tattooers: Tattooer[];
  onMarkerPress?: (tattooer: Tattooer) => void;
}

// Componente de mapa simplificado que funciona no Expo Go
// Pode ser substituído por react-native-maps quando fizer build nativo
export default function MapView({ tattooers, onMarkerPress }: MapViewProps) {
  // Filtrar apenas tatuadores com endereço (coordenadas)
  const tattooersWithLocation = tattooers.filter(
    (t) => t.studioAddress
  );

  if (tattooersWithLocation.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>📍</Text>
          <Text style={styles.placeholderTitle}>Nenhum tatuador com localização</Text>
          <Text style={styles.placeholderSubtext}>
            Os tatuadores móveis não aparecem no mapa
          </Text>
        </View>
      </View>
    );
  }

  // Calcular região central (média das coordenadas)
  const avgLat =
    tattooersWithLocation.reduce(
      (sum, t) => sum + (t.studioAddress?.latitude || 0),
      0
    ) / tattooersWithLocation.length;
  const avgLng =
    tattooersWithLocation.reduce(
      (sum, t) => sum + (t.studioAddress?.longitude || 0),
      0
    ) / tattooersWithLocation.length;

  return (
    <View style={styles.container}>
      <View style={styles.mapContainer}>
        {/* Placeholder do mapa - será substituído por react-native-maps */}
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapIcon}>🗺️</Text>
          <Text style={styles.mapText}>Mapa</Text>
          <Text style={styles.mapSubtext}>
            {tattooersWithLocation.length} tatuador(es) na região
          </Text>
        </View>

        {/* Marcadores sobrepostos */}
        <View style={styles.markersContainer}>
          {tattooersWithLocation.map((tattooer, index) => {
            // Posição relativa no mapa (simulado)
            // Distribuir marcadores de forma visualmente agradável
            const cols = 3;
            const col = index % cols;
            const row = Math.floor(index / cols);
            const spacingX = 100;
            const spacingY = 80;
            const startX = 50;
            const startY = 50;

            return (
              <TouchableOpacity
                key={tattooer.id}
                style={[
                  styles.marker,
                  {
                    left: startX + col * spacingX,
                    top: startY + row * spacingY,
                  },
                ]}
                onPress={() => onMarkerPress?.(tattooer)}
                activeOpacity={0.7}
              >
                <View style={styles.markerPin}>
                  <Text style={styles.markerText}>
                    {tattooer.name[0]}
                  </Text>
                </View>
                {tattooer.verified && (
                  <View style={styles.verifiedDot} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Legenda */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={styles.legendMarker} />
          <Text style={styles.legendText}>Tatuadores</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendMarker, styles.legendVerified]} />
          <Text style={styles.legendText}>Verificado</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  mapContainer: {
    height: 250,
    backgroundColor: '#e3f2fd',
    borderRadius: 12,
    marginHorizontal: 16,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e3f2fd',
  },
  mapIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  mapText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 4,
  },
  mapSubtext: {
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
  markersContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  marker: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerPin: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
    ...theme.shadows.medium,
  },
  markerText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  verifiedDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: theme.colors.success,
    borderWidth: 2,
    borderColor: '#fff',
  },
  placeholder: {
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    borderRadius: 12,
    marginHorizontal: 16,
    padding: 20,
  },
  placeholderText: {
    fontSize: 48,
    marginBottom: 12,
  },
  placeholderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  placeholderSubtext: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
    paddingHorizontal: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 12,
  },
  legendMarker: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: theme.colors.primary,
    marginRight: 6,
  },
  legendVerified: {
    backgroundColor: theme.colors.success,
  },
  legendText: {
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
});

