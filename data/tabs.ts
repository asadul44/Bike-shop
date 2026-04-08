import type { TabItem } from '@/models/bike';

export const tabsConfig: TabItem[] = [
  {
    key: 'home',
    icon: 'bicycle',
    label: 'Home',
    route: '/(tabs)',
  },
  {
    key: 'explore',
    icon: 'paperplane.fill',
    label: 'Explore',
    route: '/(tabs)/explore',
  },
  {
    key: 'favorites',
    icon: 'heart.fill',
    label: 'Favorites',
    route: '/favorites',
  },
  {
    key: 'profile',
    icon: 'person.crop.circle',
    label: 'Profile',
    route: '/profile',
  },
];

