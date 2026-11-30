import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/seo";
import { fetchPageContent } from "@/lib/supabase/server";
import { basicStorageDefaults } from "@/data/defaults/basicStorageDefaults";
import { getCategoryJsonLd, getBreadcrumbJsonLd, JsonLdScript } from "@/lib/structuredData";
import { mergeCategoryInitialContent } from "@/lib/seo-overrides";
import BasicStoragePageClient from "./BasicStoragePageClient";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchPageContent("basic-storage");
  const content = data?.mainContent as Record<string, any> | null;

  return {
    title: { absolute: content?.metaTitle || basicStorageDefaults.metaTitle },
    description: content?.metaDescription || basicStorageDefaults.metaDescription,
    alternates: {
      canonical: "https://www.summitbuildings.com/types/basic-storage",
    },
    openGraph: {
      title: content?.metaTitle || basicStorageDefaults.metaTitle,
      description: content?.metaDescription || basicStorageDefaults.metaDescription,
      url: "https://www.summitbuildings.com/types/basic-storage",
      images: [OG_IMAGE],
    },
  };
}

export default async function BasicStoragePage() {
  const data = await fetchPageContent("basic-storage");
  const cmsContent = data?.mainContent as Record<string, any> | null;

  const initialContent = mergeCategoryInitialContent(
    basicStorageDefaults,
    cmsContent
  );

  return (
    <>
      <JsonLdScript data={getBreadcrumbJsonLd([
        { name: "Home", url: "/" },
        { name: "Our Models", url: "/types" },
        { name: "Basic Storage", url: "/types/basic-storage" },
      ])} />
      <JsonLdScript
        data={getCategoryJsonLd({
          name: initialContent.metaTitle,
          description: initialContent.metaDescription,
          url: "/types/basic-storage",
          items: [
            { name: "Economy Shed", url: "/styles/economy-shed" },
            { name: "Budget Pro Lofted Barn", url: "/styles/budget-pro-lofted-barn" },
            { name: "Budget Pro Utility", url: "/styles/budget-pro-utility" },
          ],
        })}
      />
      <BasicStoragePageClient initialContent={initialContent} />
    </>
  );
}
