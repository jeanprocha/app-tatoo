import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Tattooer } from '../types';
import { styleLabels } from '../data/mockData';
import { theme } from '../utils/theme';

interface TattooerCardProps {
  tattooer: Tattooer;
  onPress?: () => void;
}

export default function TattooerCard({ tattooer, onPress }: TattooerCardProps) {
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
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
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
        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{tattooer.name}</Text>
          </View>
          <View style={styles.ratingRow}>
            <View style={styles.stars}>{renderStars(tattooer.rating)}</View>
            <Text style={styles.ratingText}>
              {tattooer.rating.toFixed(1)} ({tattooer.totalReviews})
            </Text>
          </View>
        </View>
      </View>

      {tattooer.bio && (
        <Text style={styles.bio} numberOfLines={2}>
          {tattooer.bio}
        </Text>
      )}

      <View style={styles.stylesContainer}>
        {tattooer.styles.slice(0, 3).map((style) => (
          <View key={style} style={styles.styleTag}>
            <Text style={styles.styleText}>{styleLabels[style]}</Text>
          </View>
        ))}
        {tattooer.styles.length > 3 && (
          <Text style={styles.moreStyles}>+{tattooer.styles.length - 3}</Text>
        )}
      </View>

      <View style={styles.footer}>
        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>A partir de</Text>
          <Text style={styles.price}>R$ {tattooer.averagePrice}</Text>
        </View>
        <View style={styles.serviceTypeContainer}>
          <Text style={styles.serviceType}>{getServiceTypeLabel()}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: 16,
    marginBottom: 16,
    ...theme.shadows.medium,
  },
  header: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: theme.colors.success,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  verifiedText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stars: {
    flexDirection: 'row',
    marginRight: 6,
  },
  ratingText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  bio: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: 12,
    lineHeight: 20,
  },
  stylesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginBottom: 12,
  },
  styleTag: {
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 6,
  },
  styleText: {
    fontSize: 12,
    color: theme.colors.primary,
    fontWeight: '500',
  },
  moreStyles: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  priceContainer: {
    flex: 1,
  },
  priceLabel: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginBottom: 2,
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  serviceTypeContainer: {
    backgroundColor: theme.colors.background,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  serviceType: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
});

