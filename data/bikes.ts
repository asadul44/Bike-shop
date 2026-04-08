import type { Bike } from "@/models/bike";

// Note: using require() with the Metro bundler for local images.

export const bikes: Bike[] = [
  {
    id: "bike-1",
    name: "Speedster X",
    brand: "Canyon",
    price: 2499,
    image: require("../assets/images/bike_1.png"),
    categoryId: "road",
    isFeatured: true,
    discountPercentage: 20,
    badgeLabel: "Best Deal",
  },
  {
    id: "bike-2",
    name: "Trail Master",
    brand: "Specialized",
    price: 2899,
    image: require("../assets/images/bike_2.png"),
    categoryId: "mountain",
    badgeLabel: "New",
    isTrending: true,
  },
  {
    id: "bike-3",
    name: "City Glide",
    brand: "Trek",
    price: 1599,
    image: require("../assets/images/bike_3.png"),
    categoryId: "city",
  },
  {
    id: "bike-4",
    name: "E-Flow Pro",
    brand: "Giant",
    price: 3299,
    image: require("../assets/images/bike_1.png"),
    categoryId: "electric",
    discountPercentage: 15,
  },
  {
    id: "bike-5",
    name: "Gravel Tour",
    brand: "Cannondale",
    price: 2199,
    image: require("../assets/images/bike_2.png"),
    categoryId: "road",
    isTrending: true,
  },
  {
    id: "bike-6",
    name: "Urban Sprint",
    brand: "Scott",
    price: 1799,
    image: require("../assets/images/bike_3.png"),
    categoryId: "city",
    isTrending: true,
  },
];

export const featuredBike: Bike | undefined = bikes.find((b) => b.isFeatured);
