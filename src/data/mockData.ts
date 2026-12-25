import type {
  ChatMessage,
  HelpRequest,
  SeniorProfile,
  ServiceCategory,
  VolunteerProfile,
} from '../types';

export interface CategoryMeta {
  id: ServiceCategory;
  label: string;
  shortDesc: string;
  examples: string;
}

export const SERVICE_CATEGORIES: CategoryMeta[] = [
  {
    id: 'groceries',
    label: 'Grocery Shopping',
    shortDesc: 'Fresh produce, pantry staples, and household essentials delivered to your kitchen.',
    examples: 'Weekly supermarket run, farmers market pickup, carrying heavy bags',
  },
  {
    id: 'hospital',
    label: 'Hospital & Clinic Visits',
    shortDesc: 'Safe, unhurried rides and a calm companion for medical appointments.',
    examples: 'Door-to-door ride, waiting room company, helping with check-in',
  },
  {
    id: 'pharmacy',
    label: 'Pharmacy & Medicine Pickup',
    shortDesc: 'Timely prescription pickups so you never miss a dose.',
    examples: 'Picking up refills, dropping off prescriptions, over-the-counter items',
  },
  {
    id: 'companionship',
    label: 'Companionship & Walks',
    shortDesc: 'Friendly conversation over tea, a gentle neighborhood walk, or reading together.',
    examples: 'Afternoon walk, board games, sharing a cup of tea',
  },
  {
    id: 'tech',
    label: 'Tech & Bill Assistance',
    shortDesc: 'Patient, jargon-free help with phones, video calls, and organizing bills.',
    examples: 'Setting up FaceTime, sorting mail, paying utility bills online',
  },
];

export const INITIAL_SENIOR: SeniorProfile = {
  id: 'senior-1',
  name: 'Margaret Eleanor',
  neighborhood: 'Maple Grove',
  phone: '(555) 234-8910',
  emergencyContactName: 'David Eleanor (Son)',
  emergencyContactPhone: '(555) 876-5432',
};

export const INITIAL_VOLUNTEERS: VolunteerProfile[] = [
  {
    id: 'vol-1',
    name: 'Clara Jenkins',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&q=80',
    verified: true,
    verificationStatus: 'Verified',
    rating: 4.9,
    completedVisits: 42,
    neighborhood: 'Maple Grove',
    radiusMiles: 5,
    phone: '(555) 391-4402',
    bio: 'Retired school nurse who loves helping neighbors stay independent and connected.',
    services: ['hospital', 'pharmacy', 'companionship'],
    availability: ['Weekday Mornings', 'Weekday Afternoons'],
    badges: ['Verified ID', 'First Aid Trained', '10+ Visits Completed', 'Top Companion'],
  },
  {
    id: 'vol-2',
    name: 'Marcus Vance',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80',
    verified: true,
    verificationStatus: 'Verified',
    rating: 4.8,
    completedVisits: 27,
    neighborhood: 'Oakwood Heights',
    radiusMiles: 6,
    phone: '(555) 612-7789',
    bio: 'Local teacher with a roomy SUV. Happy to help with heavy groceries and tech setup.',
    services: ['groceries', 'tech', 'companionship'],
    availability: ['Weekends', 'Weekday Evenings'],
    badges: ['Verified ID', '10+ Visits Completed', 'Tech Helper'],
  },
];

export const INITIAL_REQUESTS: HelpRequest[] = [
  {
    id: 'req-101',
    seniorId: 'senior-1',
    seniorName: 'Margaret Eleanor',
    category: 'hospital',
    title: 'Ride to St. Jude Eye Clinic',
    date: '2026-12-24',
    timeWindow: '9:30 AM – 11:30 AM',
    urgency: 'Soon',
    neighborhood: 'Maple Grove',
    distanceMiles: 1.2,
    notes: 'I use a lightweight folding walker. Would appreciate help from the front porch to the car.',
    familyContact: 'David Eleanor — (555) 876-5432',
    status: 'Accepted',
    volunteerId: 'vol-1',
    checkInCode: '4829',
    createdAt: '2026-12-21T14:20:00Z',
  },
  {
    id: 'req-102',
    seniorId: 'senior-1',
    seniorName: 'Margaret Eleanor',
    category: 'groceries',
    title: 'Weekly Grocery Run at GreenMarket',
    date: '2026-12-20',
    timeWindow: '2:00 PM – 4:00 PM',
    urgency: 'Flexible',
    neighborhood: 'Maple Grove',
    distanceMiles: 0.8,
    notes: 'Short list of 10 items including milk, apples, and whole wheat bread.',
    status: 'Completed',
    volunteerId: 'vol-2',
    createdAt: '2026-12-18T10:00:00Z',
    checkedInAt: '2:05 PM',
    checkedOutAt: '3:15 PM',
    completedAt: 'Dec 20, 3:15 PM',
    postVisitSummary:
      'Delivered all groceries including milk, apples, and whole wheat bread. Margaret was doing well and everything is put away in the kitchen.',
  },
  {
    id: 'req-103',
    seniorId: 'senior-2',
    seniorName: 'Arthur Pendelton',
    category: 'pharmacy',
    title: 'Prescription Pickup at Cornerstone Pharmacy',
    date: '2026-12-23',
    timeWindow: '10:00 AM – 12:00 PM',
    urgency: 'Urgent',
    neighborhood: 'Maple Grove',
    distanceMiles: 0.9,
    notes: 'Prescription is already paid for under Arthur Pendelton. Just needs pickup and drop-off at door.',
    familyContact: 'Sarah (Daughter) — (555) 441-2209',
    status: 'Open',
    createdAt: '2026-12-22T08:15:00Z',
  },
  {
    id: 'req-104',
    seniorId: 'senior-3',
    seniorName: 'Evelyn Chen',
    category: 'companionship',
    title: 'Afternoon Walk in Willow Park',
    date: '2026-12-25',
    timeWindow: '3:00 PM – 4:30 PM',
    urgency: 'Flexible',
    neighborhood: 'Oakwood Heights',
    distanceMiles: 2.4,
    notes: 'Would love company for a slow 20-minute walk and a chat on the park bench.',
    status: 'Open',
    createdAt: '2026-12-22T09:00:00Z',
  },
  {
    id: 'req-105',
    seniorId: 'senior-4',
    seniorName: 'Robert Miller',
    category: 'tech',
    title: 'Help Setting Up Video Calls on Tablet',
    date: '2026-12-26',
    timeWindow: '1:00 PM – 2:30 PM',
    urgency: 'Flexible',
    neighborhood: 'Cedar Park',
    distanceMiles: 3.1,
    notes: 'Want to learn how to answer family video calls on my iPad without accidentally muting.',
    status: 'Open',
    createdAt: '2026-12-22T09:30:00Z',
  },
];

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    requestId: 'req-101',
    senderRole: 'volunteer',
    senderName: 'Clara Jenkins',
    text: 'Hello Margaret! I accepted your ride request for Wednesday morning. I will bring my sedan which has easy step-in access.',
    timestamp: 'Yesterday, 3:15 PM',
  },
  {
    id: 'msg-2',
    requestId: 'req-101',
    senderRole: 'senior',
    senderName: 'Margaret Eleanor',
    text: 'Thank you so much, Clara! That sounds wonderful. See you at 9:30 AM.',
    timestamp: 'Yesterday, 4:02 PM',
  },
];
