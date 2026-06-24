import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, getUpdateColor } from '../constants/theme';
import { Update, UpdateType } from '../types';

interface UpdateCardProps {
  update: Update;
  isLast?: boolean;
}

const getUpdateIcon = (type: UpdateType): string => {
  switch (type) {
    case 'interview_invite':
      return 'calendar';
    case 'recruiter_reply':
      return 'chatbubble';
    case 'deadline':
      return 'alarm';
    case 'status_change':
      return 'flag';
    default:
      return 'notifications';
  }
};

const getUpdateLabel = (type: UpdateType): string => {
  switch (type) {
    case 'interview_invite':
      return 'Interview Invite';
    case 'recruiter_reply':
      return 'Recruiter Reply';
    case 'deadline':
      return 'Deadline';
    case 'status_change':
      return 'Status Update';
    default:
      return 'Update';
  }
};

const UpdateCard: React.FC<UpdateCardProps> = ({ update, isLast = false }) => {
  const color = getUpdateColor(update.type);
  const icon = getUpdateIcon(update.type);
  const label = getUpdateLabel(update.type);

  return (
    <View style={styles.container}>
      {/* Timeline */}
      <View style={styles.timeline}>
        <View style={[styles.dot, { backgroundColor: color }]}>
          <Ionicons name={icon as any} size={12} color="#fff" />
        </View>
        {!isLast && <View style={styles.line} />}
      </View>

      {/* Content */}
      <View style={[styles.content, !isLast && styles.contentBorder]}>
        {/* Top row */}
        <View style={styles.topRow}>
          <View style={[styles.typePill, { backgroundColor: color + '18' }]}>
            <Text style={[styles.typeLabel, { color }]}>{label}</Text>
          </View>
          <Text style={styles.time}>{update.time}</Text>
        </View>

        {/* Company + message */}
        <View style={styles.logoRow}>
          <View style={[styles.logo, { backgroundColor: update.logoColor + '15' }]}>
            <Text style={[styles.logoText, { color: update.logoColor }]}>
              {update.logoInitials}
            </Text>
          </View>
          <View style={styles.messageBlock}>
            <Text style={styles.company}>{update.company}</Text>
            <Text style={styles.message} numberOfLines={2}>
              {update.message}
            </Text>
          </View>
          {!update.isRead && <View style={styles.unreadDot} />}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
  },
  timeline: {
    alignItems: 'center',
    marginRight: Spacing.md,
    width: 28,
  },
  dot: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  line: {
    width: 1.5,
    flex: 1,
    backgroundColor: Colors.borderLight,
    marginTop: Spacing.xs,
  },
  content: {
    flex: 1,
    paddingBottom: Spacing.lg,
  },
  contentBorder: {
    // subtle separator via paddingBottom only
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  typePill: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  typeLabel: {
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.semibold,
  },
  time: {
    fontSize: Typography.size.xs,
    color: Colors.textTertiary,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  logo: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
    flexShrink: 0,
  },
  logoText: {
    fontSize: 10,
    fontWeight: Typography.weight.bold,
  },
  messageBlock: {
    flex: 1,
  },
  company: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  message: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.accent,
    marginLeft: Spacing.sm,
    marginTop: 4,
    flexShrink: 0,
  },
});

export default UpdateCard;
