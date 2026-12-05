import type { Metadata } from "next";
import { fetchPageContent } from "@/lib/supabase/server";
import { metalUtilityDefaults, metalUtilityConfig } from "@/data/defaults/metalUtilityDefaults";
import { getProductJsonLdFromContent, getBreadcrumbJsonLd, JsonLdScript } from "@/lib/structuredData";
import { OG_IMAGE } from "@/lib/seo";
import MetalUtilityPageClient from "./MetalUtilityPageClient";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchPageContent("metal-utility");
  const content = data?.mainContent as Record<string, any> | null;

  return {
    title: { absolute: content?.metaTitle || metalUtilityDefaults.metaTitle },
    description: content?.metaDescription || metalUtilityDefaults.metaDescription,
    alternates: {
      canonical: "https://www.summitbuildings.com/styles/metal-utility",
    },
    openGraph: {
      title: content?.metaTitle || metalUtilityDefaults.metaTitle,
      description: content?.metaDescription || metalUtilityDefaults.metaDescription,
      url: "https://www.summitbuildings.com/styles/metal-utility",
      images: [OG_IMAGE],
    },
  };
}

export default async function MetalUtilityPage() {
  const data = await fetchPageContent("metal-utility");
  const cmsContent = data?.mainContent as Record<string, any> | null;

  const initialContent = cmsContent
    ? { ...metalUtilityDefaults, ...cmsContent }
    : metalUtilityDefaults;

  return (
    <>
      <JsonLdScript data={getBreadcrumbJsonLd([
        { name: "Home", url: "/" },
        { name: "Building Styles", url: "/styles" },
        { name: "Metal Utility", url: "/styles/metal-utility" },
      ])} />
      <JsonLdScript data={getProductJsonLdFromContent(initialContent, {
        url: "/styles/metal-utility",
        category: "Basic Storage",
      })} />
      <MetalUtilityPageClient initialContent={initialContent} config={metalUtilityConfig} />
    </>
  );
}
