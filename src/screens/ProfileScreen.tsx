import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../constants/theme';
import { mockUser, mockStats } from '../data/mockData';

interface SettingRowProps {
  icon: string;
  label: string;
  value?: string;
  iconBg?: string;
  iconColor?: string;
  showChevron?: boolean;
  isDestructive?: boolean;
  onPress?: () => void;
}

const SettingRow: React.FC<SettingRowProps> = ({
  icon,
  label,
  value,
  iconBg = Colors.accentLight,
  iconColor = Colors.accent,
  showChevron = true,
  isDestructive = false,
  onPress,
}) => (
  <TouchableOpacity style={styles.settingRow} onPress={onPress} activeOpacity={0.7}>
    <View style={[styles.settingIconWrap, { backgroundColor: iconBg }]}>
      <Ionicons name={icon as any} size={16} color={isDestructive ? Colors.statusRejected : iconColor} />
    </View>
    <Text style={[styles.settingLabel, isDestructive && { color: Colors.statusRejected }]}>
      {label}
    </Text>
    <View style={styles.settingRight}>
      {value && <Text style={styles.settingValue}>{value}</Text>}
      {showChevron && (
        <Ionicons name="chevron-forward" size={14} color={Colors.textTertiary} />
      )}
    </View>
  </TouchableOpacity>
);

const ProfileScreen: React.FC = () => {
  const totalApps = mockStats.find((s) => s.label === 'Total Applied')?.value ?? 0;
  const interviews = mockStats.find((s) => s.label === 'Interviews')?.value ?? 0;
  const offers = mockStats.find((s) => s.label === 'Offers')?.value ?? 0;
  const responseRate = mockStats.find((s) => s.label === 'Response Rate')?.value ?? 0;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Profile</Text>
          <TouchableOpacity style={styles.editButton}>
            <Ionicons name="pencil" size={16} color={Colors.accent} />
          </TouchableOpacity>
        </View>

        {/* ── Avatar + Info ── */}
        <View style={styles.profileCard}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarLargeText}>{mockUser.avatarInitials}</Text>
          </View>
          <Text style={styles.profileName}>{mockUser.name}</Text>
          <Text style={styles.profileTitle}>{mockUser.title}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color={Colors.textTertiary} />
            <Text style={styles.profileLocation}>{mockUser.location}</Text>
          </View>

          {/* Divider */}
          <View style={styles.profileDivider} />

          {/* Quick stats */}
          <View style={styles.profileStatsRow}>
            <View style={styles.profileStat}>
              <Text style={styles.profileStatValue}>{totalApps}</Text>
              <Text style={styles.profileStatLabel}>Applied</Text>
            </View>
            <View style={styles.profileStatDivider} />
            <View style={styles.profileStat}>
              <Text style={styles.profileStatValue}>{interviews}</Text>
              <Text style={styles.profileStatLabel}>Interviews</Text>
            </View>
            <View style={styles.profileStatDivider} />
            <View style={styles.profileStat}>
              <Text style={styles.profileStatValue}>{offers}</Text>
              <Text style={styles.profileStatLabel}>Offers</Text>
            </View>
            <View style={styles.profileStatDivider} />
            <View style={styles.profileStat}>
              <Text style={styles.profileStatValue}>{responseRate}%</Text>
              <Text style={styles.profileStatLabel}>Response</Text>
            </View>
          </View>
        </View>

        {/* ── Job Search Goals ── */}
        <View style={styles.sectionLabel}>
          <Text style={styles.sectionLabelText}>Job Search Goals</Text>
        </View>
        <View style={styles.settingsGroup}>
          <SettingRow
            icon="briefcase-outline"
            label="Target Role"
            value={mockUser.targetRole}
            iconBg="rgba(88, 86, 214, 0.12)"
          />
          <View style={styles.settingDivider} />
          <SettingRow
            icon="cash-outline"
            label="Target Salary"
            value={mockUser.targetSalary}
            iconBg="rgba(52, 199, 89, 0.12)"
            iconColor={Colors.statusOffer}
          />
          <View style={styles.settingDivider} />
          <SettingRow
            icon="location-outline"
            label="Preferred Location"
            value="San Francisco, CA"
            iconBg="rgba(0, 122, 255, 0.12)"
            iconColor={Colors.statusApplied}
          />
        </View>

        {/* ── Account ── */}
        <View style={styles.sectionLabel}>
          <Text style={styles.sectionLabelText}>Account</Text>
        </View>
        <View style={styles.settingsGroup}>
          <SettingRow
            icon="mail-outline"
            label="Email"
            value={mockUser.email}
            iconBg="rgba(88, 86, 214, 0.12)"
          />
          <View style={styles.settingDivider} />
          <SettingRow
            icon="lock-closed-outline"
            label="Password"
            value="••••••••"
            iconBg="rgba(142, 142, 147, 0.12)"
            iconColor={Colors.textSecondary}
          />
          <View style={styles.settingDivider} />
          <SettingRow
            icon="link-outline"
            label="LinkedIn Profile"
            value="Connected"
            iconBg="rgba(0, 119, 181, 0.12)"
            iconColor="#0077B5"
          />
        </View>

        {/* ── Preferences ── */}
        <View style={styles.sectionLabel}>
          <Text style={styles.sectionLabelText}>Preferences</Text>
        </View>
        <View style={styles.settingsGroup}>
          <SettingRow
            icon="notifications-outline"
            label="Notifications"
            iconBg="rgba(255, 149, 0, 0.12)"
            iconColor={Colors.statusInterview}
          />
          <View style={styles.settingDivider} />
          <SettingRow
            icon="moon-outline"
            label="Appearance"
            value="Light"
            iconBg="rgba(88, 86, 214, 0.12)"
          />
          <View style={styles.settingDivider} />
          <SettingRow
            icon="shield-checkmark-outline"
            label="Privacy"
            iconBg="rgba(52, 199, 89, 0.12)"
            iconColor={Colors.statusOffer}
          />
          <View style={styles.settingDivider} />
          <SettingRow
            icon="cloud-upload-outline"
            label="Export Data"
            iconBg="rgba(0, 122, 255, 0.12)"
            iconColor={Colors.statusApplied}
          />
        </View>

        {/* ── Danger Zone ── */}
        <View style={styles.settingsGroup}>
          <SettingRow
            icon="log-out-outline"
            label="Sign Out"
            iconBg="rgba(255, 59, 48, 0.12)"
            isDestructive
            showChevron={false}
          />
        </View>

        {/* Version */}
        <Text style={styles.version}>JobTracker v1.0.0 · Made with ♥</Text>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  screenTitle: {
    fontSize: Typography.size.xxxl,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.8,
  },
  editButton: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.accentLight,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Profile card
  profileCard: {
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    marginBottom: Spacing.xl,
    ...Shadows.md,
  },
  avatarLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
    ...Shadows.md,
  },
  avatarLargeText: {
    fontSize: Typography.size.xl,
    fontWeight: Typography.weight.bold,
    color: Colors.textOnAccent,
  },
  profileName: {
    fontSize: Typography.size.xl,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  profileTitle: {
    fontSize: Typography.size.md,
    color: Colors.textSecondary,
    marginTop: 4,
    fontWeight: Typography.weight.medium,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: Spacing.sm,
  },
  profileLocation: {
    fontSize: Typography.size.sm,
    color: Colors.textTertiary,
  },
  profileDivider: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.borderLight,
    marginVertical: Spacing.lg,
  },
  profileStatsRow: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
  profileStat: {
    flex: 1,
    alignItems: 'center',
  },
  profileStatValue: {
    fontSize: Typography.size.xl,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  profileStatLabel: {
    fontSize: Typography.size.xs,
    color: Colors.textTertiary,
    marginTop: 3,
    fontWeight: Typography.weight.medium,
  },
  profileStatDivider: {
    width: 1,
    height: 32,
    backgroundColor: Colors.border,
  },

  // Settings
  sectionLabel: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  sectionLabelText: {
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.semibold,
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  settingsGroup: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
    overflow: 'hidden',
    ...Shadows.sm,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  settingIconWrap: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingLabel: {
    flex: 1,
    fontSize: Typography.size.md,
    color: Colors.textPrimary,
    fontWeight: Typography.weight.medium,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  settingValue: {
    fontSize: Typography.size.sm,
    color: Colors.textTertiary,
    maxWidth: 120,
  },
  settingDivider: {
    height: 1,
    backgroundColor: Colors.borderLight,
    marginLeft: Spacing.lg + 32 + Spacing.md,
  },

  version: {
    textAlign: 'center',
    fontSize: Typography.size.xs,
    color: Colors.textTertiary,
    marginBottom: Spacing.md,
  },
});

export default ProfileScreen;
