import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/seo";
import { fetchPageContent } from "@/lib/supabase/server";
import LocationPageClient from "@/components/LocationPageClient";
import { perryvilleDefaults } from "@/data/defaults/locationDefaults";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchPageContent("perryville-mo");
  const content = data?.mainContent as Record<string, any> | null;

  const title = content?.metaTitle || perryvilleDefaults.metaTitle;
  const description = content?.metaDescription || perryvilleDefaults.metaDescription;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: "https://www.summitbuildings.com/perryville-mo",
    },
    openGraph: {
      title,
      description,
      url: "https://www.summitbuildings.com/perryville-mo",
      images: [OG_IMAGE],
    },
  };
}

export default async function PerryvillePage() {
  return <LocationPageClient slug="perryville-mo" defaults={perryvilleDefaults} />;
}
