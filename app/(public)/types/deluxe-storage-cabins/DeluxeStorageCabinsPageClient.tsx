"use client";

import BrochureTypesCategoryView from '@/components/BrochureTypesCategoryView';
import { deluxeStorageCabinsDefaults, DeluxeStorageCabinsContent } from '@/data/defaults/deluxeStorageCabinsDefaults';

export default function DeluxeStorageCabinsPageClient({ initialContent }: { initialContent: any }) {
  return (
    <BrochureTypesCategoryView<DeluxeStorageCabinsContent>
      slug="deluxe-storage-cabins"
      eyebrow="Deluxe Storage & Cabins"
      defaultContent={deluxeStorageCabinsDefaults}
      initialContent={initialContent}
      defaultDesignLabel="Design This Building"
    />
  );
}
