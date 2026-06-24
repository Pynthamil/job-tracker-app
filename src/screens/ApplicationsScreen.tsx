import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Platform,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import {
  Colors,
  Typography,
  Spacing,
  BorderRadius,
  Shadows,
  getStatusColor,
} from '../constants/theme';
import { mockApplications } from '../data/mockData';
import { ApplicationStatus } from '../types';
import ApplicationCard from '../components/ApplicationCard';
import EmptyState from '../components/EmptyState';

const ALL_STATUSES: ApplicationStatus[] = [
  'Wishlist',
  'Applied',
  'OA',
  'Interview',
  'Offer',
  'Rejected',
];

const ApplicationsScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<ApplicationStatus | null>(null);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const filtered = useMemo(() => {
    return mockApplications.filter((app) => {
      const matchesSearch =
        !searchQuery ||
        app.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.role.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = !selectedStatus || app.status === selectedStatus;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, selectedStatus]);

  const countByStatus = useMemo(() => {
    const counts: Record<string, number> = {};
    mockApplications.forEach((app) => {
      counts[app.status] = (counts[app.status] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* ── Fixed Header ── */}
      <View style={styles.headerContainer}>
        <Text style={styles.screenTitle}>Applications</Text>
        <Text style={styles.screenSubtitle}>{mockApplications.length} total</Text>

        {/* Search */}
        <View
          style={[
            styles.searchBar,
            isSearchFocused && styles.searchBarFocused,
          ]}
        >
          <Ionicons
            name="search-outline"
            size={18}
            color={isSearchFocused ? Colors.accent : Colors.textTertiary}
          />
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search companies or roles…"
            placeholderTextColor={Colors.textTertiary}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            selectionColor={Colors.accent}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color={Colors.textTertiary} />
            </TouchableOpacity>
          )}
        </View>

        {/* Status filter pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pillsContainer}
          style={styles.pillsScrollView}
        >
          {/* All pill */}
          <TouchableOpacity
            style={[
              styles.pill,
              !selectedStatus && styles.pillActive,
            ]}
            onPress={() => setSelectedStatus(null)}
          >
            <Text
              style={[
                styles.pillText,
                !selectedStatus && styles.pillTextActive,
              ]}
            >
              All ({mockApplications.length})
            </Text>
          </TouchableOpacity>

          {ALL_STATUSES.map((status) => {
            const isActive = selectedStatus === status;
            const count = countByStatus[status] || 0;
            const colors = getStatusColor(status);

            return (
              <TouchableOpacity
                key={status}
                style={[
                  styles.pill,
                  isActive && { backgroundColor: colors.bg, borderColor: colors.text },
                ]}
                onPress={() =>
                  setSelectedStatus(isActive ? null : status)
                }
              >
                <View
                  style={[
                    styles.pillDot,
                    { backgroundColor: isActive ? colors.text : Colors.textTertiary },
                  ]}
                />
                <Text
                  style={[
                    styles.pillText,
                    isActive && { color: colors.text, fontWeight: Typography.weight.semibold },
                  ]}
                >
                  {status} ({count})
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* ── Application List ── */}
      {filtered.length === 0 ? (
        <EmptyState
          icon="briefcase-outline"
          title="No applications found"
          subtitle="Try adjusting your search or filters"
        />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ApplicationCard application={item} />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* ── FAB ── */}
      <TouchableOpacity style={styles.fab} activeOpacity={0.85}>
        <Ionicons name="add" size={28} color={Colors.textOnAccent} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerContainer: {
    backgroundColor: Colors.background,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  screenTitle: {
    fontSize: Typography.size.xxxl,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.8,
    paddingHorizontal: Spacing.lg,
  },
  screenSubtitle: {
    fontSize: Typography.size.sm,
    color: Colors.textTertiary,
    paddingHorizontal: Spacing.lg,
    marginTop: 4,
    marginBottom: Spacing.lg,
  },

  // Search
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    marginHorizontal: Spacing.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Platform.OS === 'ios' ? Spacing.md : Spacing.sm,
    borderWidth: 1.5,
    borderColor: Colors.border,
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  searchBarFocused: {
    borderColor: Colors.accent,
    ...Shadows.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: Typography.size.md,
    color: Colors.textPrimary,
    padding: 0,
  },

  // Filter pills
  pillsScrollView: {
    paddingLeft: Spacing.lg,
  },
  pillsContainer: {
    paddingRight: Spacing.lg,
    gap: Spacing.sm,
    paddingBottom: Spacing.xs,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 5,
  },
  pillActive: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  pillDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  pillText: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.weight.medium,
  },
  pillTextActive: {
    color: Colors.textOnAccent,
    fontWeight: Typography.weight.semibold,
  },

  // List
  listContent: {
    paddingTop: Spacing.lg,
    paddingBottom: 120,
  },

  // FAB
  fab: {
    position: 'absolute',
    right: Spacing.xl,
    bottom: Spacing.xxxl,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.lg,
  },
});

export default ApplicationsScreen;
