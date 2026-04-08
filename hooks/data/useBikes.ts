import { useMemo } from 'react';

import { bikes, featuredBike } from '@/data/bikes';
import type { Bike } from '@/models/bike';

export function useBikes() {
  const allBikes = bikes;

  const getBikesByCategory = (categoryId: string): Bike[] => {
    if (categoryId === 'all') {
      return allBikes;
    }
    return allBikes.filter((bike) => bike.categoryId === categoryId);
  };

  const popularBikes = useMemo(() => allBikes.slice(0, 5), [allBikes]);

  return {
    bikes: allBikes,
    featuredBike,
    popularBikes,
    getBikesByCategory,
  };
}

