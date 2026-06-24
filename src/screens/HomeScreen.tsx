import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Platform,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../constants/theme';
import {
  mockUser,
  mockStats,
  mockUpdates,
  mockInterviews,
  recentApplications,
} from '../data/mockData';

import AIPromptBar from '../components/AIPromptBar';
import StatCard from '../components/StatCard';
import ApplicationCard from '../components/ApplicationCard';
import InterviewCard from '../components/InterviewCard';
import UpdateCard from '../components/UpdateCard';
import SectionHeader from '../components/SectionHeader';

const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
};

const getFormattedDate = (): string => {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
};

const HomeScreen: React.FC = () => {
  const firstName = mockUser.name.split(' ')[0];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>
              {getGreeting()}, {firstName} 👋
            </Text>
            <Text style={styles.date}>{getFormattedDate()}</Text>
          </View>

          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.notifButton}>
              <Ionicons name="notifications-outline" size={20} color={Colors.textSecondary} />
              <View style={styles.notifBadge} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.avatar}>
              <Text style={styles.avatarText}>{mockUser.avatarInitials}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── AI Prompt Bar ── */}
        <AIPromptBar onSubmit={(text) => console.log('AI query:', text)} />

        {/* ── Stats ── */}
        <SectionHeader title="Overview" subtitle="Your job search at a glance" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.statsScroll}
          style={styles.statsScrollView}
        >
          {mockStats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </ScrollView>

        {/* ── Recent Updates ── */}
        <View style={styles.section}>
          <SectionHeader
            title="Recent Updates"
            subtitle={`${mockUpdates.filter((u) => !u.isRead).length} unread`}
            actionLabel="See all"
          />
          <View style={styles.updatesContainer}>
            {mockUpdates.slice(0, 4).map((update, index) => (
              <UpdateCard
                key={update.id}
                update={update}
                isLast={index === 3}
              />
            ))}
          </View>
        </View>

        {/* ── Upcoming Interviews ── */}
        <View style={styles.section}>
          <SectionHeader
            title="Upcoming Interviews"
            subtitle={`${mockInterviews.length} scheduled`}
            actionLabel="See all"
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.interviewScroll}
          >
            {mockInterviews.map((interview) => (
              <InterviewCard key={interview.id} interview={interview} />
            ))}
          </ScrollView>
        </View>

        {/* ── Recent Applications ── */}
        <View style={styles.section}>
          <SectionHeader
            title="Recent Applications"
            actionLabel="See all"
          />
          {recentApplications.map((app) => (
            <ApplicationCard key={app.id} application={app} />
          ))}
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: Spacing.xl,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    fontSize: Typography.size.xxl,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  date: {
    fontSize: Typography.size.sm,
    color: Colors.textTertiary,
    marginTop: 3,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  notifButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.sm,
  },
  notifBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.statusRejected,
    borderWidth: 1.5,
    borderColor: Colors.background,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.sm,
  },
  avatarText: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.bold,
    color: Colors.textOnAccent,
  },

  // Stats
  statsScrollView: {
    marginBottom: Spacing.xl,
  },
  statsScroll: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
  },

  // Section wrappers
  section: {
    marginBottom: Spacing.xl,
  },
  updatesContainer: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    marginHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
    ...Shadows.sm,
  },
  interviewScroll: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
  },

  bottomPadding: {
    height: Spacing.xxxl,
  },
});

export default HomeScreen;
