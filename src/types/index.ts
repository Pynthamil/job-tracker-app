export type ApplicationStatus =
  | 'Wishlist'
  | 'Applied'
  | 'OA'
  | 'Interview'
  | 'Offer'
  | 'Rejected';

export type UpdateType =
  | 'interview_invite'
  | 'recruiter_reply'
  | 'deadline'
  | 'status_change';

export interface Application {
  id: string;
  company: string;
  role: string;
  status: ApplicationStatus;
  dateApplied: string;
  logoColor: string;
  logoInitials: string;
  location: string;
  salary?: string;
  recruiter?: string;
  notes?: string;
  jobType?: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
}

export interface Interview {
  id: string;
  company: string;
  role: string;
  type: string;
  date: string;
  time: string;
  logoColor: string;
  logoInitials: string;
  platform?: string;
  interviewerName?: string;
}

export interface Update {
  id: string;
  type: UpdateType;
  company: string;
  message: string;
  time: string;
  logoColor: string;
  logoInitials: string;
  isRead?: boolean;
}

export interface StatData {
  label: string;
  value: number;
  icon: string;
  color: string;
  trend?: number;
}

export interface UserProfile {
  name: string;
  email: string;
  title: string;
  location: string;
  avatarInitials: string;
  avatarColor: string;
  targetRole: string;
  targetSalary: string;
  joinedDate: string;
}

export interface CalendarEvent {
  id: string;
  date: string;
  title: string;
  type: 'interview' | 'deadline' | 'followup';
  company: string;
  time?: string;
  logoColor: string;
  logoInitials: string;
}

export interface ChartDataPoint {
  x: string | number;
  y: number;
}
