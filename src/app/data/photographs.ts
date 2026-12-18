export type PhotoCategory = 'Education' | 'Community development' | 'Technology training' | 'Youth empowerment';

export interface FoundationPhoto {
  src: string;
  alt: string;
  category: PhotoCategory;
  caption: string;
}

// Optimized WebP derivatives live under public/photos/. The user-supplied
// originals remain untouched in the top-level images/ folder.
export const foundationPhotos: FoundationPhoto[] = [
  {
    src: '/photos/community-learning-classroom.webp',
    alt: 'A volunteer supporting children as they learn together in a classroom.',
    category: 'Education',
    caption: 'Learning together',
  },
  {
    src: '/photos/children-with-books.webp',
    alt: 'Children holding books and learning materials together.',
    category: 'Education',
    caption: 'Books and learning',
  },
  {
    src: '/photos/students-digital-learning.webp',
    alt: 'Students learning with tablets in a classroom and outdoors.',
    category: 'Education',
    caption: 'Digital learning',
  },
  {
    src: '/photos/women-computer-training-orhcw.webp',
    alt: 'Women using desktop computers during a skills training session; the supplied image includes ORHCW branding.',
    category: 'Technology training',
    caption: 'Computer skills · supplied image with ORHCW branding',
  },
  {
    src: '/photos/community-tree-planting-elder.webp',
    alt: 'A woman helping an older community member plant a young tree.',
    category: 'Community development',
    caption: 'Community care and planting',
  },
  {
    src: '/photos/community-tree-planting-group.webp',
    alt: 'A group of women planting a young tree together outdoors.',
    category: 'Community development',
    caption: 'Growing together',
  },
  {
    src: '/photos/children-learning-outdoors.webp',
    alt: 'A group of children learning with a volunteer outdoors.',
    category: 'Youth empowerment',
    caption: 'A shared learning moment',
  },
  {
    src: '/photos/community-reading-mentor.webp',
    alt: 'A mentor reading and working with children in front of a painted wall.',
    category: 'Education',
    caption: 'Reading and mentoring',
  },
  {
    src: '/photos/children-learning-support.webp',
    alt: 'A volunteer helping children with their written learning activities.',
    category: 'Education',
    caption: 'Learning support',
  },
  {
    src: '/photos/community-learning-facilitator.webp',
    alt: 'A facilitator speaking with children during a group learning activity.',
    category: 'Community development',
    caption: 'Community learning',
  },
];

export const photoCategories = ['All', ...new Set(foundationPhotos.map((photo) => photo.category))];
