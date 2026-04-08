import React from "react";

import { AppText } from "@/components/ui/AppText";
import { Box } from "@/components/ui/Box";

type SectionHeadingProps = {
  title: string;
  count: number;
  suffix?: string; // default: results
};

export function SectionHeading({
  title,
  count,
  suffix = "results",
}: SectionHeadingProps) {
  return (
    <Box row align="center" justify="space-between" marginBottom="lg">
      <AppText variant="heading2">{title}</AppText>
      <AppText variant="caption" colorToken="textSecondary">
        {count} {suffix}
      </AppText>
    </Box>
  );
}
