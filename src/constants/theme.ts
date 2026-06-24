import { Platform } from 'react-native';

export const Colors = {
  // Backgrounds
  background: '#F2F2F7',
  surface: '#FFFFFF',
  surfaceSecondary: '#F9F9FB',

  // Text
  textPrimary: '#1C1C1E',
  textSecondary: '#6E6E73',
  textTertiary: '#AEAEB2',
  textOnAccent: '#FFFFFF',

  // Accent
  accent: '#5856D6',
  accentLight: 'rgba(88, 86, 214, 0.12)',
  accentMid: 'rgba(88, 86, 214, 0.25)',

  // Status Colors
  statusWishlist: '#8E8E93',
  statusWishlistBg: 'rgba(142, 142, 147, 0.12)',
  statusApplied: '#007AFF',
  statusAppliedBg: 'rgba(0, 122, 255, 0.12)',
  statusOA: '#AF52DE',
  statusOABg: 'rgba(175, 82, 222, 0.12)',
  statusInterview: '#FF9500',
  statusInterviewBg: 'rgba(255, 149, 0, 0.12)',
  statusOffer: '#34C759',
  statusOfferBg: 'rgba(52, 199, 89, 0.12)',
  statusRejected: '#FF3B30',
  statusRejectedBg: 'rgba(255, 59, 48, 0.12)',

  // Update Type Colors
  updateInterview: '#5856D6',
  updateRecruiter: '#007AFF',
  updateDeadline: '#FF9500',
  updateStatus: '#34C759',

  // Borders
  border: '#E5E5EA',
  borderLight: '#F0F0F5',

  // Shadows
  shadowColor: '#000000',

  // Tab Bar
  tabActive: '#5856D6',
  tabInactive: '#AEAEB2',
  tabBarBg: '#FFFFFF',
};

export const Typography = {
  // Font families
  fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',

  // Sizes
  size: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
    xxxl: 28,
    display: 34,
  },

  // Weights
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    heavy: '800' as const,
  },

  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  section: 40,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  full: 999,
};

export const Shadows = {
  sm: {
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const getStatusColor = (status: string): { text: string; bg: string } => {
  switch (status) {
    case 'Wishlist':
      return { text: Colors.statusWishlist, bg: Colors.statusWishlistBg };
    case 'Applied':
      return { text: Colors.statusApplied, bg: Colors.statusAppliedBg };
    case 'OA':
      return { text: Colors.statusOA, bg: Colors.statusOABg };
    case 'Interview':
      return { text: Colors.statusInterview, bg: Colors.statusInterviewBg };
    case 'Offer':
      return { text: Colors.statusOffer, bg: Colors.statusOfferBg };
    case 'Rejected':
      return { text: Colors.statusRejected, bg: Colors.statusRejectedBg };
    default:
      return { text: Colors.textSecondary, bg: Colors.border };
  }
};

export const getUpdateColor = (type: string): string => {
  switch (type) {
    case 'interview_invite':
      return Colors.updateInterview;
    case 'recruiter_reply':
      return Colors.updateRecruiter;
    case 'deadline':
      return Colors.updateDeadline;
    case 'status_change':
      return Colors.updateStatus;
    default:
      return Colors.textSecondary;
  }
};
