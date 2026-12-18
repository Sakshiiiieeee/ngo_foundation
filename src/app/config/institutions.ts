export type InstitutionId = 'foundation' | 'sanas-infotech' | 'sanas-institute';

export interface Institution {
  id: InstitutionId;
  name: string;
  shortName: string;
  basePath: string;
  accent: string;
  description: string;
  logo: string;
  logoAlt: string;
}

export const institutions: Institution[] = [
  {
    id: 'foundation',
    name: 'ABHIDNYA FOUNDATION',
    shortName: 'Abhidnya Foundation',
    basePath: '',
    accent: '#087F80',
    description: 'A foundation connecting education, skills and community initiatives.',
    logo: '/logos/abhidnya-foundation.png',
    logoAlt: 'ABHIDNYA FOUNDATION official logo',
  },
  {
    id: 'sanas-infotech',
    name: 'Sanas Infotech',
    shortName: 'Sanas Infotech',
    basePath: '/sanas-infotech',
    accent: '#2877B8',
    description: 'A technology and digital-skills learning initiative. Programme details are demo content.',
    logo: '/logos/sanas-infotech.webp',
    logoAlt: 'Sanas Infotech official logo',
  },
  {
    id: 'sanas-institute',
    name: 'Sanas Institute of Technology & Skill Development',
    shortName: "Sana's Institute",
    basePath: '/sanas-institute',
    accent: '#7252A5',
    description: 'A skill-development institute presented with provisional demo content.',
    logo: '/logos/sanas-institute.webp',
    logoAlt: 'Sanas Institute of Technology & Skill Development official logo',
  },
];

export const foundationNavigation = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Our institutions', path: '/institutions' },
  { label: 'Initiatives', path: '/initiatives' },
  { label: 'Sports Management', path: '/sports-management' },
  { label: 'Events', path: '/events' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Videos', path: '/videos' },
  { label: 'Contact', path: '/contact' },
];

export const instituteNavigation = (basePath: string) => [
  { label: 'Home', path: basePath || '/' },
  { label: 'About', path: `${basePath}/about` },
  { label: 'Courses', path: `${basePath}/courses` },
  { label: 'Events', path: `${basePath}/events` },
  { label: 'Gallery', path: `${basePath}/gallery` },
  { label: 'Videos', path: `${basePath}/videos` },
  { label: 'Contact', path: `${basePath}/contact` },
];

export const adminNavigation = [
  { label: 'Dashboard', path: '/admin' },
  { label: 'Institutions', path: '/admin/institutions' },
  { label: 'Events', path: '/admin/events' },
  { label: 'Registrations', path: '/admin/registrations' },
  { label: 'Programmes', path: '/admin/programmes' },
  { label: 'Media', path: '/admin/media' },
  { label: 'Content', path: '/admin/content' },
  { label: 'Enquiries', path: '/admin/enquiries' },
  { label: 'Reports', path: '/admin/reports' },
  { label: 'Users & roles', path: '/admin/users' },
  { label: 'Settings', path: '/admin/settings' },
];
