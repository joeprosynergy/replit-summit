import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/seo";
import { fetchPageContent } from "@/lib/supabase/server";
import LocationPageClient from "@/components/LocationPageClient";
import { bonneTerreDefaults } from "@/data/defaults/locationDefaults";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchPageContent("bonne-terre-mo");
  const content = data?.mainContent as Record<string, any> | null;

  const title = content?.metaTitle || bonneTerreDefaults.metaTitle;
  const description = content?.metaDescription || bonneTerreDefaults.metaDescription;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: "https://www.summitbuildings.com/bonne-terre-mo",
    },
    openGraph: {
      title,
      description,
      url: "https://www.summitbuildings.com/bonne-terre-mo",
      images: [OG_IMAGE],
    },
  };
}

export default async function BonneTerrePage() {
  return <LocationPageClient slug="bonne-terre-mo" defaults={bonneTerreDefaults} />;
}
