import type { Metadata } from "next";
import { fetchPageContent } from "@/lib/supabase/server";
import { loftedGarageDefaults, loftedGarageConfig } from "@/data/defaults/loftedGarageDefaults";
import { getProductJsonLdFromContent, getBreadcrumbJsonLd, JsonLdScript } from "@/lib/structuredData";
import { OG_IMAGE } from "@/lib/seo";
import LoftedGaragePageClient from "./LoftedGaragePageClient";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchPageContent("lofted-garage");
  const content = data?.mainContent as Record<string, any> | null;

  return {
    title: { absolute: content?.metaTitle || loftedGarageDefaults.metaTitle },
    description: content?.metaDescription || loftedGarageDefaults.metaDescription,
    alternates: {
      canonical: "https://www.summitbuildings.com/styles/lofted-garage",
    },
    openGraph: {
      title: content?.metaTitle || loftedGarageDefaults.metaTitle,
      description: content?.metaDescription || loftedGarageDefaults.metaDescription,
      url: "https://www.summitbuildings.com/styles/lofted-garage",
      images: [OG_IMAGE],
    },
  };
}

export default async function LoftedGaragePage() {
  const data = await fetchPageContent("lofted-garage");
  const cmsContent = data?.mainContent as Record<string, any> | null;

  const initialContent = cmsContent
    ? { ...loftedGarageDefaults, ...cmsContent }
    : loftedGarageDefaults;

  return (
    <>
      <JsonLdScript data={getBreadcrumbJsonLd([
        { name: "Home", url: "/" },
        { name: "Building Styles", url: "/styles" },
        { name: "Painted Pro Series Lofted Garage", url: "/styles/lofted-garage" },
      ])} />
      <JsonLdScript data={getProductJsonLdFromContent(initialContent, {
        url: "/styles/lofted-garage",
        category: "Garages & Carports",
      })} />
      <LoftedGaragePageClient initialContent={initialContent} config={loftedGarageConfig} />
    </>
  );
}
