import type { Metadata } from "next";
import { fetchPageContent } from "@/lib/supabase/server";
import { metalLoftedBarnDefaults, metalLoftedBarnConfig } from "@/data/defaults/metalLoftedBarnDefaults";
import { getProductJsonLdFromContent, getBreadcrumbJsonLd, JsonLdScript } from "@/lib/structuredData";
import { OG_IMAGE } from "@/lib/seo";
import MetalLoftedBarnPageClient from "./MetalLoftedBarnPageClient";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchPageContent("metal-lofted-barn");
  const content = data?.mainContent as Record<string, any> | null;

  return {
    title: { absolute: content?.metaTitle || metalLoftedBarnDefaults.metaTitle },
    description: content?.metaDescription || metalLoftedBarnDefaults.metaDescription,
    alternates: {
      canonical: "https://www.summitbuildings.com/styles/metal-lofted-barn",
    },
    openGraph: {
      title: content?.metaTitle || metalLoftedBarnDefaults.metaTitle,
      description: content?.metaDescription || metalLoftedBarnDefaults.metaDescription,
      url: "https://www.summitbuildings.com/styles/metal-lofted-barn",
      images: [OG_IMAGE],
    },
  };
}

export default async function MetalLoftedBarnPage() {
  const data = await fetchPageContent("metal-lofted-barn");
  const cmsContent = data?.mainContent as Record<string, any> | null;

  const initialContent = cmsContent
    ? { ...metalLoftedBarnDefaults, ...cmsContent }
    : metalLoftedBarnDefaults;

  return (
    <>
      <JsonLdScript data={getBreadcrumbJsonLd([
        { name: "Home", url: "/" },
        { name: "Building Styles", url: "/styles" },
        { name: "Metal Lofted Barn", url: "/styles/metal-lofted-barn" },
      ])} />
      <JsonLdScript data={getProductJsonLdFromContent(initialContent, {
        url: "/styles/metal-lofted-barn",
        category: "Basic Storage",
      })} />
      <MetalLoftedBarnPageClient initialContent={initialContent} config={metalLoftedBarnConfig} />
    </>
  );
}
