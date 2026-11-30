import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/seo";
import { fetchPageContent } from "@/lib/supabase/server";
import LocationPageClient from "@/components/LocationPageClient";
import { festusDefaults } from "@/data/defaults/locationDefaults";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchPageContent("festus-mo");
  const content = data?.mainContent as Record<string, any> | null;

  const title = content?.metaTitle || festusDefaults.metaTitle;
  const description = content?.metaDescription || festusDefaults.metaDescription;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: "https://www.summitbuildings.com/festus-mo",
    },
    openGraph: {
      title,
      description,
      url: "https://www.summitbuildings.com/festus-mo",
      images: [OG_IMAGE],
    },
  };
}

export default async function FestusPage() {
  return <LocationPageClient slug="festus-mo" defaults={festusDefaults} />;
}
