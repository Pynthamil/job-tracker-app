import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../constants/theme';
import { StatData } from '../types';

interface StatCardProps {
  stat: StatData;
}

const StatCard: React.FC<StatCardProps> = ({ stat }) => {
  const isPercent = stat.label === 'Response Rate';

  return (
    <View style={styles.card}>
      <View style={[styles.iconContainer, { backgroundColor: stat.color + '18' }]}>
        <Ionicons name={stat.icon as any} size={18} color={stat.color} />
      </View>
      <Text style={styles.value}>
        {stat.value}{isPercent ? '%' : ''}
      </Text>
      <Text style={styles.label}>{stat.label}</Text>
      {stat.trend !== undefined && (
        <View style={styles.trendRow}>
          <Ionicons
            name={stat.trend >= 0 ? 'arrow-up' : 'arrow-down'}
            size={10}
            color={stat.trend >= 0 ? Colors.statusOffer : Colors.statusRejected}
          />
          <Text
            style={[
              styles.trend,
              { color: stat.trend >= 0 ? Colors.statusOffer : Colors.statusRejected },
            ]}
          >
            {Math.abs(stat.trend)}{isPercent ? '%' : ''}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginRight: Spacing.md,
    minWidth: 120,
    alignItems: 'flex-start',
    ...Shadows.md,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  value: {
    fontSize: Typography.size.xxl,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  label: {
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.medium,
    color: Colors.textSecondary,
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
    gap: 2,
  },
  trend: {
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.semibold,
  },
});

export default StatCard;
