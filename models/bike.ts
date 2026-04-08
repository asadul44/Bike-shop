import type { ImageSourcePropType } from "react-native";

export type BikeCategory = {
  id: string;
  label: string;
  icon: string;
};

export type Bike = {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: ImageSourcePropType;
  categoryId: string;
  isFeatured?: boolean;
  discountPercentage?: number;
  badgeLabel?: string;
  isTrending?: boolean;
};

export type QuickAction = {
  id: string;
  icon: string;
  label: string;
};

export type TabItem = {
  key: string;
  icon: string;
  label: string;
  route: string;
};
