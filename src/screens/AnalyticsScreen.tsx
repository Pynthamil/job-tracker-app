import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  Dimensions,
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
import {
  mockStats,
  statusDistribution,
  conversionFunnel,
  applicationsOverTime,
} from '../data/mockData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CHART_WIDTH = SCREEN_WIDTH - Spacing.lg * 2;
const BAR_MAX_HEIGHT = 100;
const MAX_VALUE = Math.max(...applicationsOverTime.map((d) => d.y));

const AnalyticsScreen: React.FC = () => {
  const totalApps = mockStats.find((s) => s.label === 'Total Applied')?.value ?? 0;
  const interviews = mockStats.find((s) => s.label === 'Interviews')?.value ?? 0;
  const offers = mockStats.find((s) => s.label === 'Offers')?.value ?? 0;
  const responseRate = mockStats.find((s) => s.label === 'Response Rate')?.value ?? 0;

  const interviewRate = totalApps > 0 ? Math.round((interviews / totalApps) * 100) : 0;
  const offerRate = interviews > 0 ? Math.round((offers / interviews) * 100) : 0;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Analytics</Text>
          <Text style={styles.screenSubtitle}>Your job search insights</Text>
        </View>

        {/* ── Summary KPIs ── */}
        <View style={styles.kpiRow}>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiValue}>{totalApps}</Text>
            <Text style={styles.kpiLabel}>Total Applications</Text>
          </View>
          <View style={[styles.kpiCard, styles.kpiCardAccent]}>
            <Text style={[styles.kpiValue, { color: Colors.textOnAccent }]}>
              {responseRate}%
            </Text>
            <Text style={[styles.kpiLabel, { color: 'rgba(255,255,255,0.75)' }]}>
              Response Rate
            </Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiValue}>{interviewRate}%</Text>
            <Text style={styles.kpiLabel}>Interview Rate</Text>
          </View>
        </View>

        {/* ── Applications Over Time (Bar Chart) ── */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Applications Over Time</Text>
          <Text style={styles.chartSubtitle}>Weekly breakdown</Text>

          <View style={styles.barChart}>
            {applicationsOverTime.map((point, index) => {
              const barHeight = (point.y / MAX_VALUE) * BAR_MAX_HEIGHT;
              const isMax = point.y === MAX_VALUE;
              return (
                <View key={index} style={styles.barWrapper}>
                  <Text style={styles.barValue}>{point.y}</Text>
                  <View style={styles.barTrack}>
                    <View
                      style={[
                        styles.bar,
                        {
                          height: barHeight,
                          backgroundColor: isMax ? Colors.accent : Colors.accentMid,
                        },
                      ]}
                    />
                  </View>
                  <Text style={styles.barLabel}>{point.x}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* ── Status Distribution (Horizontal bars) ── */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Status Distribution</Text>
          <Text style={styles.chartSubtitle}>Applications by stage</Text>

          {statusDistribution.map((item) => {
            const pct = Math.round((item.y / totalApps) * 100);
            return (
              <View key={item.x} style={styles.distRow}>
                <Text style={styles.distLabel}>{item.x}</Text>
                <View style={styles.distTrack}>
                  <View
                    style={[
                      styles.distBar,
                      { width: `${pct}%`, backgroundColor: item.color },
                    ]}
                  />
                </View>
                <Text style={styles.distCount}>{item.y}</Text>
              </View>
            );
          })}
        </View>

        {/* ── Conversion Funnel ── */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Conversion Funnel</Text>
          <Text style={styles.chartSubtitle}>Applications to offers</Text>

          {conversionFunnel.map((item, index) => {
            const widthPct = (item.count / conversionFunnel[0].count) * 100;
            const conversionPct =
              index > 0
                ? Math.round((item.count / conversionFunnel[index - 1].count) * 100)
                : 100;

            return (
              <View key={item.stage} style={styles.funnelRow}>
                <View style={styles.funnelLeft}>
                  <Text style={styles.funnelStage}>{item.stage}</Text>
                  <Text style={styles.funnelCount}>{item.count}</Text>
                </View>
                <View style={styles.funnelTrack}>
                  <View
                    style={[
                      styles.funnelBar,
                      {
                        width: `${widthPct}%`,
                        backgroundColor: item.color,
                        opacity: 1 - index * 0.12,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.funnelPct}>
                  {index === 0 ? '—' : `${conversionPct}%`}
                </Text>
              </View>
            );
          })}
        </View>

        {/* ── Insights ── */}
        <View style={styles.insightsCard}>
          <View style={styles.insightsHeader}>
            <Ionicons name="bulb-outline" size={18} color={Colors.statusInterview} />
            <Text style={styles.insightsTitle}>AI Insights</Text>
          </View>
          <View style={styles.insightRow}>
            <View style={[styles.insightDot, { backgroundColor: Colors.statusOffer }]} />
            <Text style={styles.insightText}>
              Your response rate is above industry average (avg 30%)
            </Text>
          </View>
          <View style={styles.insightRow}>
            <View style={[styles.insightDot, { backgroundColor: Colors.statusInterview }]} />
            <Text style={styles.insightText}>
              You have 4 upcoming interviews — great momentum!
            </Text>
          </View>
          <View style={styles.insightRow}>
            <View style={[styles.insightDot, { backgroundColor: Colors.accent }]} />
            <Text style={styles.insightText}>
              Applications peak on Tuesdays in your history
            </Text>
          </View>
          <View style={styles.insightRow}>
            <View style={[styles.insightDot, { backgroundColor: Colors.statusApplied }]} />
            <Text style={styles.insightText}>
              4 applications haven't received a response in 2+ weeks
            </Text>
          </View>
        </View>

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
  screenSubtitle: {
    fontSize: Typography.size.sm,
    color: Colors.textTertiary,
    marginTop: 3,
  },

  // KPIs
  kpiRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    ...Shadows.sm,
  },
  kpiCardAccent: {
    backgroundColor: Colors.accent,
  },
  kpiValue: {
    fontSize: Typography.size.xl,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  kpiLabel: {
    fontSize: Typography.size.xs,
    color: Colors.textTertiary,
    textAlign: 'center',
    marginTop: 3,
    fontWeight: Typography.weight.medium,
  },

  // Chart cards
  chartCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
    ...Shadows.md,
  },
  chartTitle: {
    fontSize: Typography.size.lg,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
    letterSpacing: -0.3,
  },
  chartSubtitle: {
    fontSize: Typography.size.sm,
    color: Colors.textTertiary,
    marginTop: 3,
    marginBottom: Spacing.xl,
  },

  // Bar chart
  barChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.sm,
    height: BAR_MAX_HEIGHT + 48,
  },
  barWrapper: {
    flex: 1,
    alignItems: 'center',
  },
  barValue: {
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.semibold,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  barTrack: {
    width: '100%',
    height: BAR_MAX_HEIGHT,
    justifyContent: 'flex-end',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.sm,
    overflow: 'hidden',
  },
  bar: {
    width: '100%',
    borderRadius: BorderRadius.sm,
    minHeight: 4,
  },
  barLabel: {
    fontSize: Typography.size.xs,
    color: Colors.textTertiary,
    marginTop: 6,
    fontWeight: Typography.weight.medium,
  },

  // Distribution
  distRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  distLabel: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    width: 68,
    fontWeight: Typography.weight.medium,
  },
  distTrack: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  distBar: {
    height: 8,
    borderRadius: BorderRadius.full,
    minWidth: 4,
  },
  distCount: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
    width: 20,
    textAlign: 'right',
  },

  // Funnel
  funnelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  funnelLeft: {
    width: 80,
  },
  funnelStage: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
  },
  funnelCount: {
    fontSize: Typography.size.xs,
    color: Colors.textTertiary,
    marginTop: 2,
  },
  funnelTrack: {
    flex: 1,
    height: 28,
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.sm,
    overflow: 'hidden',
  },
  funnelBar: {
    height: 28,
    borderRadius: BorderRadius.sm,
    minWidth: 8,
  },
  funnelPct: {
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.semibold,
    color: Colors.textSecondary,
    width: 32,
    textAlign: 'right',
  },

  // Insights
  insightsCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    marginHorizontal: Spacing.lg,
    ...Shadows.md,
  },
  insightsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  insightsTitle: {
    fontSize: Typography.size.lg,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
    letterSpacing: -0.3,
  },
  insightRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  insightDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 5,
    flexShrink: 0,
  },
  insightText: {
    flex: 1,
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});

export default AnalyticsScreen;
