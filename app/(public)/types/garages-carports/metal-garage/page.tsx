import type { Metadata } from "next";
import { fetchPageContent } from "@/lib/supabase/server";
import { metalGarageDefaults, metalGarageConfig } from "@/data/defaults/metalGarageDefaults";
import { getProductJsonLdFromContent, getBreadcrumbJsonLd, JsonLdScript } from "@/lib/structuredData";
import { OG_IMAGE } from "@/lib/seo";
import MetalGaragePageClient from "./MetalGaragePageClient";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchPageContent("metal-garage");
  const content = data?.mainContent as Record<string, any> | null;

  return {
    title: { absolute: content?.metaTitle || metalGarageDefaults.metaTitle },
    description: content?.metaDescription || metalGarageDefaults.metaDescription,
    alternates: {
      canonical: "https://www.summitbuildings.com/styles/metal-garage",
    },
    openGraph: {
      title: content?.metaTitle || metalGarageDefaults.metaTitle,
      description: content?.metaDescription || metalGarageDefaults.metaDescription,
      url: "https://www.summitbuildings.com/styles/metal-garage",
      images: [OG_IMAGE],
    },
  };
}

export default async function MetalGaragePage() {
  const data = await fetchPageContent("metal-garage");
  const cmsContent = data?.mainContent as Record<string, any> | null;

  const initialContent = cmsContent
    ? { ...metalGarageDefaults, ...cmsContent }
    : metalGarageDefaults;

  return (
    <>
      <JsonLdScript data={getBreadcrumbJsonLd([
        { name: "Home", url: "/" },
        { name: "Building Styles", url: "/styles" },
        { name: "Metal Garage", url: "/styles/metal-garage" },
      ])} />
      <JsonLdScript data={getProductJsonLdFromContent(initialContent, {
        url: "/styles/metal-garage",
        category: "Garages & Carports",
      })} />
      <MetalGaragePageClient initialContent={initialContent} config={metalGarageConfig} />
    </>
  );
}
