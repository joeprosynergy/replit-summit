"use client";

import BrochureTypesCategoryView from '@/components/BrochureTypesCategoryView';
import { garagesCarportsDefaults, GaragesCarportsContent } from '@/data/defaults/garagesCarportsDefaults';

export default function GaragesCarportsPageClient({ initialContent }: { initialContent: any }) {
  return (
    <BrochureTypesCategoryView<GaragesCarportsContent>
      slug="garages-carports"
      eyebrow="Garages & Carports"
      defaultContent={garagesCarportsDefaults}
      initialContent={initialContent}
      defaultDesignLabel="Design This Building"
    />
  );
}
