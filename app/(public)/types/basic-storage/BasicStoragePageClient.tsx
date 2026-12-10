"use client";

import BrochureTypesCategoryView from '@/components/BrochureTypesCategoryView';
import { basicStorageDefaults, BasicStorageContent } from '@/data/defaults/basicStorageDefaults';

export default function BasicStoragePageClient({ initialContent }: { initialContent: any }) {
  return (
    <BrochureTypesCategoryView<BasicStorageContent>
      slug="basic-storage"
      eyebrow="Basic Storage Lineup"
      defaultContent={basicStorageDefaults}
      initialContent={initialContent}
      defaultDesignLabel="Design This Shed"
    />
  );
}
