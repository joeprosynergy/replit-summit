import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/seo";
import { fetchPageContent } from "@/lib/supabase/server";
import LocationPageClient from "@/components/LocationPageClient";
import { deslogeDefaults } from "@/data/defaults/locationDefaults";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchPageContent("desloge-mo");
  const content = data?.mainContent as Record<string, any> | null;

  const title = content?.metaTitle || deslogeDefaults.metaTitle;
  const description = content?.metaDescription || deslogeDefaults.metaDescription;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: "https://www.summitbuildings.com/desloge-mo",
    },
    openGraph: {
      title,
      description,
      url: "https://www.summitbuildings.com/desloge-mo",
      images: [OG_IMAGE],
    },
  };
}

export default async function DeslogePage() {
  return <LocationPageClient slug="desloge-mo" defaults={deslogeDefaults} />;
}
