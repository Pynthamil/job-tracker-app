import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  Colors,
  Typography,
  Spacing,
  BorderRadius,
  Shadows,
} from '../constants/theme';
import { Interview } from '../types';

interface InterviewCardProps {
  interview: Interview;
  onPress?: () => void;
}

const InterviewCard: React.FC<InterviewCardProps> = ({ interview, onPress }) => {
  const typeColor = interview.type.includes('Final')
    ? Colors.statusOffer
    : interview.type.includes('Technical')
    ? Colors.accent
    : interview.type.includes('Offer')
    ? Colors.statusOffer
    : Colors.statusInterview;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>
      {/* Date pill */}
      <View style={styles.datePill}>
        <Text style={styles.dateMonth}>{interview.date.split(' ')[0].toUpperCase()}</Text>
        <Text style={styles.dateDay}>{interview.date.split(' ')[1]}</Text>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Content */}
      <View style={styles.content}>
        {/* Logo */}
        <View style={[styles.logo, { backgroundColor: interview.logoColor + '18' }]}>
          <Text style={[styles.logoText, { color: interview.logoColor }]}>
            {interview.logoInitials}
          </Text>
        </View>

        <Text style={styles.company} numberOfLines={1}>
          {interview.company}
        </Text>
        <Text style={styles.role} numberOfLines={2}>
          {interview.role}
        </Text>

        {/* Type badge */}
        <View style={[styles.typeBadge, { backgroundColor: typeColor + '18' }]}>
          <Text style={[styles.typeText, { color: typeColor }]}>{interview.type}</Text>
        </View>

        {/* Time row */}
        <View style={styles.timeRow}>
          <Ionicons name="time-outline" size={12} color={Colors.textTertiary} />
          <Text style={styles.time}>{interview.time}</Text>
        </View>

        {interview.platform && (
          <View style={styles.platformRow}>
            <Ionicons name="videocam-outline" size={12} color={Colors.textTertiary} />
            <Text style={styles.platform}>{interview.platform}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    width: 180,
    marginRight: Spacing.md,
    overflow: 'hidden',
    ...Shadows.md,
  },
  datePill: {
    backgroundColor: Colors.accent,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  dateMonth: {
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.bold,
    color: 'rgba(255,255,255,0.75)',
    letterSpacing: 1,
  },
  dateDay: {
    fontSize: Typography.size.xxl,
    fontWeight: Typography.weight.bold,
    color: Colors.textOnAccent,
    letterSpacing: -0.5,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderLight,
  },
  content: {
    padding: Spacing.lg,
  },
  logo: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  logoText: {
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.bold,
  },
  company: {
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
    letterSpacing: -0.1,
  },
  role: {
    fontSize: Typography.size.xs,
    color: Colors.textSecondary,
    marginTop: 2,
    marginBottom: Spacing.md,
    lineHeight: 16,
  },
  typeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.md,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.md,
  },
  typeText: {
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.semibold,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  time: {
    fontSize: Typography.size.xs,
    color: Colors.textTertiary,
  },
  platformRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  platform: {
    fontSize: Typography.size.xs,
    color: Colors.textTertiary,
  },
});

export default InterviewCard;
