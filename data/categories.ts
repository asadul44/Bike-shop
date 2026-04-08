import type { BikeCategory } from '@/models/bike';

export const bikeCategories: BikeCategory[] = [
  { id: 'all', label: 'All', icon: 'bicycle' },
  { id: 'road', label: 'Road', icon: 'bolt' },
  { id: 'mountain', label: 'Mountain', icon: 'mountain.2' },
  { id: 'city', label: 'City', icon: 'building.2' },
  { id: 'electric', label: 'Electric', icon: 'bolt.badge.a' },
];

