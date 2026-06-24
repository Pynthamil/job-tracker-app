import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  Colors,
  Typography,
  Spacing,
  BorderRadius,
  Shadows,
  getStatusColor,
} from '../constants/theme';
import { Application } from '../types';

interface ApplicationCardProps {
  application: Application;
  onPress?: () => void;
  compact?: boolean;
}

const ApplicationCard: React.FC<ApplicationCardProps> = ({
  application,
  onPress,
  compact = false,
}) => {
  const statusColors = getStatusColor(application.status);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <TouchableOpacity
      style={[styles.card, compact && styles.cardCompact]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Logo */}
      <View style={[styles.logo, { backgroundColor: application.logoColor + '18' }]}>
        <Text style={[styles.logoText, { color: application.logoColor }]}>
          {application.logoInitials}
        </Text>
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.company} numberOfLines={1}>
          {application.company}
        </Text>
        <Text style={styles.role} numberOfLines={1}>
          {application.role}
        </Text>
        {!compact && (
          <Text style={styles.location} numberOfLines={1}>
            {application.location}
          </Text>
        )}
      </View>

      {/* Right side */}
      <View style={styles.right}>
        <View style={[styles.statusBadge, { backgroundColor: statusColors.bg }]}>
          <Text style={[styles.statusText, { color: statusColors.text }]}>
            {application.status}
          </Text>
        </View>
        <Text style={styles.date}>{formatDate(application.dateApplied)}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  cardCompact: {
    padding: Spacing.md,
    marginHorizontal: 0,
    marginBottom: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  logoText: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.bold,
  },
  info: {
    flex: 1,
    marginRight: Spacing.md,
  },
  company: {
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
    letterSpacing: -0.1,
  },
  role: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  location: {
    fontSize: Typography.size.xs,
    color: Colors.textTertiary,
    marginTop: 2,
  },
  right: {
    alignItems: 'flex-end',
    gap: Spacing.sm,
  },
  statusBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  statusText: {
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.semibold,
  },
  date: {
    fontSize: Typography.size.xs,
    color: Colors.textTertiary,
  },
});

export default ApplicationCard;
