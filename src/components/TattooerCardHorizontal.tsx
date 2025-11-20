import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Tattooer } from '../types';
import { styleLabels } from '../data/mockData';
import { theme } from '../utils/theme';

interface TattooerCardHorizontalProps {
  tattooer: Tattooer;
  onPress?: () => void;
}

export default function TattooerCardHorizontal({
  tattooer,
  onPress,
}: TattooerCardHorizontalProps) {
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

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{tattooer.name[0]}</Text>
        </View>
        {tattooer.verified && (
          <View style={styles.verifiedBadge}>
            <Text style={styles.verifiedText}>✓</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {tattooer.name}
        </Text>
        <View style={styles.ratingRow}>
          <View style={styles.stars}>{renderStars(tattooer.rating)}</View>
          <Text style={styles.ratingText}>{tattooer.rating.toFixed(1)}</Text>
        </View>
        <Text style={styles.reviews}>({tattooer.totalReviews} avaliações)</Text>
        <View style={styles.stylesRow}>
          {tattooer.styles.slice(0, 2).map((style) => (
            <View key={style} style={styles.styleTag}>
              <Text style={styles.styleText}>{styleLabels[style]}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.price}>A partir de R$ {tattooer.averagePrice}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 180,
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: 10,
    marginRight: 10,
    ...theme.shadows.small,
  },
  avatarContainer: {
    position: 'relative',
    alignItems: 'center',
    marginBottom: 6,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -2,
    right: '30%',
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: theme.colors.success,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  verifiedText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  content: {
    alignItems: 'center',
  },
  name: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 3,
    textAlign: 'center',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 1,
  },
  stars: {
    flexDirection: 'row',
    marginRight: 3,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.text,
  },
  reviews: {
    fontSize: 10,
    color: theme.colors.textSecondary,
    marginBottom: 6,
  },
  stylesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 6,
  },
  styleTag: {
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginHorizontal: 2,
    marginBottom: 2,
  },
  styleText: {
    fontSize: 9,
    color: theme.colors.primary,
    fontWeight: '500',
  },
  price: {
    fontSize: 13,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginTop: 2,
  },
});

