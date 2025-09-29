export interface User {
  id: string;
  email: string;
  name: string;
  membershipId: string;
  role: 'student' | 'officer';
  branch?: string;
  year?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  type: 'workshop' | 'seminar' | 'competition' | 'conference';
  organizer: string;
  registrationRequired: boolean;
  maxParticipants?: number;
  currentParticipants: number;
  images: string[];
  createdBy: string;
  createdAt: string;
  tags: string[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'event' | 'announcement' | 'reminder';
  timestamp: string;
  read: boolean;
}