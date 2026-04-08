import { BikeCard, SectionHeading } from "@/components/bike-shop";
import { CategoryPills } from "@/components/bike-shop/CategoryPills";
import { HeroPromoCard } from "@/components/bike-shop/HeroPromoCard";
import { ScreenHeader } from "@/components/bike-shop/ScreenHeader";
import { Screen } from "@/components/ui/Screen";
import { useBikes } from "@/hooks/data/useBikes";
import { useCategories } from "@/hooks/data/useCategories";
import { useQuickActions } from "@/hooks/data/useQuickActions";
import { Bike } from "@/models/bike";
import { useTheme } from "@/providers/ThemeProvider";
import React, { useMemo, useState } from "react";
import { FlatList, View } from "react-native";

export default function HomeScreen() {
  const { theme } = useTheme();
  const { bikes } = useBikes();
  const { categories } = useCategories();
  const { featuredBike, getBikesByCategory } = useBikes();

  const { actions } = useQuickActions();

  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("all");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const categoryLabelById = useMemo(
    () =>
      Object.fromEntries(
        categories.map((category) => [category.id, category.label]),
      ),
    [categories],
  );

  const filteredBikes = useMemo(
    () => getBikesByCategory(selectedCategoryId),
    [getBikesByCategory, selectedCategoryId],
  );

  const trendingBikes = useMemo(
    () => bikes.filter((bike: Bike) => bike.isTrending),
    [bikes],
  );
  const toggleFavorite = (bikeId: string) => {
    setFavorites((prev) => ({
      ...prev,
      [bikeId]: !prev[bikeId],
    }));
  };

  const renderBikeCard = ({ item }: { item: Bike }) => {
    const isFavorite = !!favorites[item.id];
    const categoryLabel = categoryLabelById[item.categoryId] ?? "Road Bike";
    return (
      <BikeCard
        bike={item}
        categoryLabel={categoryLabel}
        isFavorite={isFavorite}
        onToggleFavorite={() => toggleFavorite(item.id)}
      />
    );
  };
  return (
    <Screen scroll contentContainerStyle={{ paddingBottom: theme.spacing.xxl }}>
      <ScreenHeader title="Choose your Bike" onPressSearch={() => {}} />
      {/* Hero promo */}
      {featuredBike ? (
        <HeroPromoCard bike={featuredBike}></HeroPromoCard>
      ) : null}

      {/* Category pills */}
      <CategoryPills
        categories={categories}
        selectedId={selectedCategoryId}
        onSelect={setSelectedCategoryId}
      />
      {/* Popular bikes */}

      <SectionHeading title="Popular bikes" count={bikes.length} />

      <FlatList
        data={filteredBikes}
        keyExtractor={(item) => item.id}
        renderItem={renderBikeCard}
        horizontal
        showsHorizontalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ width: 16 }} />}
        contentContainerStyle={{ paddingVertical: 4 }}
      />

      <SectionHeading title="Trending bikes" count={trendingBikes.length} />
      <FlatList
        data={trendingBikes}
        renderItem={renderBikeCard}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ width: 16 }} />}
        contentContainerStyle={{ paddingVertical: 4 }}
      />
    </Screen>
  );
}
