import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/seo";
import { fetchPageContent } from "@/lib/supabase/server";
import LocationPageClient from "@/components/LocationPageClient";
import { potosiDefaults } from "@/data/defaults/locationDefaults";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchPageContent("potosi-mo");
  const content = data?.mainContent as Record<string, any> | null;

  const title = content?.metaTitle || potosiDefaults.metaTitle;
  const description = content?.metaDescription || potosiDefaults.metaDescription;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: "https://www.summitbuildings.com/potosi-mo",
    },
    openGraph: {
      title,
      description,
      url: "https://www.summitbuildings.com/potosi-mo",
      images: [OG_IMAGE],
    },
  };
}

export default async function PotosiPage() {
  return <LocationPageClient slug="potosi-mo" defaults={potosiDefaults} />;
}
