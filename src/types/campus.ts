export type ServiceCategory =
  | 'Laundry & Dry Cleaning'
  | 'Printing & Photocopy'
  | 'Stationery & Books'
  | 'Food & Tiffin Services'
  | 'Mobile & Electronics Repair'
  | 'Transportation'
  | 'Other Local Services';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Laundry & Dry Cleaning',
  'Printing & Photocopy',
  'Stationery & Books',
  'Food & Tiffin Services',
  'Mobile & Electronics Repair',
  'Transportation',
  'Other Local Services',
];

export type ListingStatus = 'approved' | 'pending' | 'rejected';

export interface Listing {
  listing_id: string;
  business_name: string;
  category: ServiceCategory;
  description: string;
  location: string;
  price_range: string;
  phone?: string;
  whatsapp?: string;
  availability: string;
  status: ListingStatus;
  is_demo?: boolean;
  verified_by?: string;
  student_note?: string;
  created_at: string;
}

export type EventCategory = 'Academic' | 'Hostel Life' | 'Clubs & Tech' | 'Sports';

export interface CampusEvent {
  id: string;
  title: string;
  category: EventCategory;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  organizer: string;
  description: string;
  attendees: number;
  capacity: number;
  rsvped: boolean;
  featured?: boolean;
}

export type AnnouncementPriority = 'Important' | 'Academic' | 'Hostel' | 'Campus Update';

export interface Announcement {
  id: string;
  title: string;
  summary: string;
  details: string;
  category: AnnouncementPriority;
  department: string;
  publishedAt: string;
  pinned?: boolean;
}

export interface ActivityItem {
  id: string;
  action: string;
  target: string;
  timestamp: string;
  type: 'service' | 'event' | 'admin' | 'bookmark' | 'announcement';
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  timestamp: string;
  read: boolean;
  route?: NavRoute;
  targetId?: string;
}

export type UserRole = 'student' | 'admin';

export interface UserProfile {
  name: string;
  email: string;
  role: UserRole;
  studentId: string;
  residence: string;
  program: string;
  semester: string;
  signedIn: boolean;
}

export type NavRoute =
  | 'dashboard'
  | 'explore'
  | 'listing-detail'
  | 'events'
  | 'saved'
  | 'submit'
  | 'admin';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone: 'success' | 'info' | 'error';
}
