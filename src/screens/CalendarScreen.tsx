import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../constants/theme';
import { mockCalendarEvents } from '../data/mockData';
import { CalendarEvent } from '../types';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

// For demo purposes, use June 2024
const DEMO_YEAR = 2024;
const DEMO_MONTH = 5; // June (0-indexed)

const getEventTypeColor = (type: string): string => {
  switch (type) {
    case 'interview': return Colors.accent;
    case 'deadline': return Colors.statusRejected;
    case 'followup': return Colors.statusInterview;
    default: return Colors.textTertiary;
  }
};

const getEventTypeIcon = (type: string): string => {
  switch (type) {
    case 'interview': return 'videocam-outline';
    case 'deadline': return 'alarm-outline';
    case 'followup': return 'mail-outline';
    default: return 'calendar-outline';
  }
};

const CalendarScreen: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<number>(24); // June 24

  // Build calendar grid for June 2024
  const firstDay = new Date(DEMO_YEAR, DEMO_MONTH, 1).getDay();
  const daysInMonth = new Date(DEMO_YEAR, DEMO_MONTH + 1, 0).getDate();

  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) calendarDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarDays.push(d);

  // Events indexed by day
  const eventsByDay: Record<number, CalendarEvent[]> = {};
  mockCalendarEvents.forEach((ev) => {
    const day = parseInt(ev.date.split('-')[2], 10);
    if (!eventsByDay[day]) eventsByDay[day] = [];
    eventsByDay[day].push(ev);
  });

  const selectedEvents = eventsByDay[selectedDate] || [];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <View>
            <Text style={styles.screenTitle}>Calendar</Text>
            <Text style={styles.screenSubtitle}>
              {MONTHS[DEMO_MONTH]} {DEMO_YEAR}
            </Text>
          </View>
          <TouchableOpacity style={styles.todayButton}>
            <Text style={styles.todayText}>Today</Text>
          </TouchableOpacity>
        </View>

        {/* ── Calendar Grid ── */}
        <View style={styles.calendarCard}>
          {/* Day labels */}
          <View style={styles.weekRow}>
            {DAYS_OF_WEEK.map((day) => (
              <Text key={day} style={styles.dayLabel}>{day}</Text>
            ))}
          </View>

          {/* Date cells */}
          <View style={styles.daysGrid}>
            {calendarDays.map((day, index) => {
              if (!day) {
                return <View key={`empty-${index}`} style={styles.dayCell} />;
              }

              const isSelected = day === selectedDate;
              const isToday = day === 24; // hardcoded for demo
              const dayEvents = eventsByDay[day] || [];
              const hasEvents = dayEvents.length > 0;

              return (
                <TouchableOpacity
                  key={day}
                  style={[
                    styles.dayCell,
                    isSelected && styles.dayCellSelected,
                    isToday && !isSelected && styles.dayCellToday,
                  ]}
                  onPress={() => setSelectedDate(day)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.dayNumber,
                      isSelected && styles.dayNumberSelected,
                      isToday && !isSelected && styles.dayNumberToday,
                    ]}
                  >
                    {day}
                  </Text>
                  {hasEvents && (
                    <View style={styles.dotRow}>
                      {dayEvents.slice(0, 3).map((ev, i) => (
                        <View
                          key={i}
                          style={[
                            styles.eventDot,
                            { backgroundColor: isSelected ? 'rgba(255,255,255,0.7)' : getEventTypeColor(ev.type) },
                          ]}
                        />
                      ))}
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* ── Selected Day Events ── */}
        <View style={styles.eventsSection}>
          <Text style={styles.eventsTitle}>
            {selectedEvents.length > 0
              ? `June ${selectedDate}`
              : `June ${selectedDate} — No events`}
          </Text>

          {selectedEvents.length === 0 ? (
            <View style={styles.noEvents}>
              <Ionicons name="calendar-outline" size={24} color={Colors.textTertiary} />
              <Text style={styles.noEventsText}>Free day — great for applications!</Text>
            </View>
          ) : (
            selectedEvents.map((event) => (
              <TouchableOpacity
                key={event.id}
                style={styles.eventCard}
                activeOpacity={0.75}
              >
                <View
                  style={[
                    styles.eventColorBar,
                    { backgroundColor: getEventTypeColor(event.type) },
                  ]}
                />
                <View style={styles.eventLogo}>
                  <Text style={[styles.eventLogoText, { color: event.logoColor }]}>
                    {event.logoInitials}
                  </Text>
                </View>
                <View style={styles.eventInfo}>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                  <Text style={styles.eventCompany}>{event.company}</Text>
                  {event.time && (
                    <View style={styles.eventTimeRow}>
                      <Ionicons name="time-outline" size={12} color={Colors.textTertiary} />
                      <Text style={styles.eventTime}>{event.time}</Text>
                    </View>
                  )}
                </View>
                <View
                  style={[
                    styles.eventTypeBadge,
                    { backgroundColor: getEventTypeColor(event.type) + '18' },
                  ]}
                >
                  <Ionicons
                    name={getEventTypeIcon(event.type) as any}
                    size={14}
                    color={getEventTypeColor(event.type)}
                  />
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>

        {/* ── Upcoming this month ── */}
        <View style={styles.upcomingSection}>
          <Text style={styles.eventsTitle}>All This Month</Text>
          {mockCalendarEvents.map((event) => {
            const day = parseInt(event.date.split('-')[2], 10);
            return (
              <TouchableOpacity
                key={event.id}
                style={styles.upcomingRow}
                onPress={() => setSelectedDate(day)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.upcomingDot,
                    { backgroundColor: getEventTypeColor(event.type) },
                  ]}
                />
                <Text style={styles.upcomingDay}>Jun {day}</Text>
                <View style={styles.upcomingInfo}>
                  <Text style={styles.upcomingTitle}>{event.title}</Text>
                  <Text style={styles.upcomingCompany}>{event.company}</Text>
                </View>
                <Ionicons name="chevron-forward" size={14} color={Colors.textTertiary} />
              </TouchableOpacity>
            );
          })}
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
  screenSubtitle: {
    fontSize: Typography.size.sm,
    color: Colors.textTertiary,
    marginTop: 3,
  },
  todayButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.accentLight,
  },
  todayText: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.semibold,
    color: Colors.accent,
  },

  // Calendar card
  calendarCard: {
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    ...Shadows.md,
    marginBottom: Spacing.xl,
  },
  weekRow: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  dayLabel: {
    flex: 1,
    textAlign: 'center',
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.semibold,
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BorderRadius.md,
    padding: 2,
  },
  dayCellSelected: {
    backgroundColor: Colors.accent,
  },
  dayCellToday: {
    backgroundColor: Colors.accentLight,
  },
  dayNumber: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.medium,
    color: Colors.textPrimary,
  },
  dayNumberSelected: {
    color: Colors.textOnAccent,
    fontWeight: Typography.weight.bold,
  },
  dayNumberToday: {
    color: Colors.accent,
    fontWeight: Typography.weight.bold,
  },
  dotRow: {
    flexDirection: 'row',
    gap: 2,
    marginTop: 2,
  },
  eventDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },

  // Events
  eventsSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  eventsTitle: {
    fontSize: Typography.size.lg,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
    letterSpacing: -0.3,
  },
  noEvents: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
  },
  noEventsText: {
    fontSize: Typography.size.md,
    color: Colors.textTertiary,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    overflow: 'hidden',
    ...Shadows.sm,
  },
  eventColorBar: {
    width: 3,
    alignSelf: 'stretch',
    borderRadius: 2,
    marginRight: Spacing.md,
  },
  eventLogo: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  eventLogoText: {
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.bold,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
  },
  eventCompany: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  eventTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  eventTime: {
    fontSize: Typography.size.xs,
    color: Colors.textTertiary,
  },
  eventTypeBadge: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.sm,
  },

  // Upcoming list
  upcomingSection: {
    paddingHorizontal: Spacing.lg,
  },
  upcomingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    gap: Spacing.md,
  },
  upcomingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  upcomingDay: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.semibold,
    color: Colors.textSecondary,
    width: 48,
  },
  upcomingInfo: {
    flex: 1,
  },
  upcomingTitle: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.medium,
    color: Colors.textPrimary,
  },
  upcomingCompany: {
    fontSize: Typography.size.xs,
    color: Colors.textTertiary,
    marginTop: 1,
  },
});

export default CalendarScreen;
