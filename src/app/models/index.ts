import type { InstitutionId } from '../config/institutions';
export type { InstitutionId } from '../config/institutions';

export type PublicationStatus = 'draft' | 'published' | 'archived';
export type EventStatus = 'open' | 'closed' | 'cancelled';
export type EnquiryStatus = 'new' | 'in-progress' | 'resolved';
export type ProgrammeType = 'course' | 'initiative';

export interface DemoRecord { id: string; institutionId: InstitutionId; createdAt: string }
export interface InstitutionProfile {
  id: InstitutionId;
  name: string;
  shortName: string;
  description: string;
  accent: string;
  email: string;
  phone: string;
  address: string;
  socialLinks: { website: string; instagram: string; facebook: string; youtube: string };
}
export interface EventRecord extends DemoRecord {
  slug: string; title: string; category: string; startsAt?: string; endsAt?: string;
  venue: string; description: string; capacity: number; publication: PublicationStatus;
  status: EventStatus; attendanceCount: number; eventPeriod?: 'upcoming' | 'past';
}
export interface RegistrationRecord extends DemoRecord {
  reference: string; eventId: string; fullName: string; contact: string; city: string;
  consent: boolean; attended: boolean;
}
export interface ProgrammeRecord extends DemoRecord {
  type: ProgrammeType; slug: string; title: string; category: string; description: string;
  duration: string; mode: string; publication: PublicationStatus; topics: string[];
}
export interface EnquiryRecord extends DemoRecord {
  reference: string; name: string; email: string; phone: string; subject: string;
  programmeId: string; message: string; status: EnquiryStatus; internalNote: string;
}
export interface AlbumRecord extends DemoRecord {
  slug: string; title: string; description: string; category: string; eventId: string;
  images: string[]; publication: PublicationStatus;
}
export interface VideoRecord extends DemoRecord {
  slug: string; title: string; description: string; category: string; eventId: string;
  youtubeUrl: string; featured: boolean; publication: PublicationStatus;
  channel?: string; duration?: string; availability?: 'verified' | 'unverified';
}
export interface DemoUser extends DemoRecord { name: string; email: string; role: 'Super Admin' | 'Institution Admin'; }
export interface ActivityRecord { id: string; label: string; createdAt: string; institutionId: InstitutionId }
export interface SiteContent { headline: string; introduction: string; ctaText: string; ctaPath: string; announcement: string; featuredEventId: string; featuredAlbumId: string; featuredVideoId: string }
export interface DemoStore {
  version: 1;
  institutions: InstitutionProfile[];
  events: EventRecord[];
  registrations: RegistrationRecord[];
  programmes: ProgrammeRecord[];
  enquiries: EnquiryRecord[];
  albums: AlbumRecord[];
  videos: VideoRecord[];
  users: DemoUser[];
  activity: ActivityRecord[];
  content: SiteContent;
}
