import { bikeCategories } from '@/data/categories';

export function useCategories() {
  return {
    categories: bikeCategories,
  };
}

