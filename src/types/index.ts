export type UserRole = 'senior' | 'volunteer' | 'family';

export type TextSize = 'normal' | 'large' | 'xlarge';

export type ServiceCategory =
  | 'groceries'
  | 'hospital'
  | 'pharmacy'
  | 'companionship'
  | 'tech';

export type UrgencyLevel = 'Flexible' | 'Soon' | 'Urgent';

export type RequestStatus =
  | 'Open'
  | 'Accepted'
  | 'On the Way'
  | 'In Progress'
  | 'Completed';

export interface VolunteerProfile {
  id: string;
  name: string;
  photoUrl: string;
  verified: boolean;
  verificationStatus: 'Pending' | 'Verified';
  rating: number;
  completedVisits: number;
  neighborhood: string;
  radiusMiles: number;
  phone: string;
  bio: string;
  services: ServiceCategory[];
  availability: string[];
  badges: string[];
}

export interface SeniorProfile {
  id: string;
  name: string;
  neighborhood: string;
  phone: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
}

export interface HelpRequest {
  id: string;
  seniorId: string;
  seniorName: string;
  category: ServiceCategory;
  title: string;
  date: string;
  timeWindow: string;
  urgency: UrgencyLevel;
  neighborhood: string;
  distanceMiles: number;
  notes: string;
  familyContact?: string;
  status: RequestStatus;
  volunteerId?: string;
  createdAt: string;
  checkInCode?: string;
  checkedInAt?: string;
  checkedOutAt?: string;
  completedAt?: string;
  postVisitSummary?: string;
}

export interface ChatMessage {
  id: string;
  requestId: string;
  senderRole: UserRole;
  senderName: string;
  text: string;
  timestamp: string;
}
