import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/seo";
import { fetchPageContent } from "@/lib/supabase/server";
import { deluxeStorageCabinsDefaults } from "@/data/defaults/deluxeStorageCabinsDefaults";
import { getCategoryJsonLd, getBreadcrumbJsonLd, JsonLdScript } from "@/lib/structuredData";
import {
  mergeCategoryInitialContent,
  resolveDeluxeMetaTitle,
} from "@/lib/seo-overrides";
import DeluxeStorageCabinsPageClient from "./DeluxeStorageCabinsPageClient";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchPageContent("deluxe-storage-cabins");
  const content = data?.mainContent as Record<string, any> | null;
  const title = resolveDeluxeMetaTitle(
    content?.metaTitle,
    deluxeStorageCabinsDefaults.metaTitle
  );
  const description =
    content?.metaDescription || deluxeStorageCabinsDefaults.metaDescription;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: "https://www.summitbuildings.com/types/deluxe-storage-cabins",
    },
    openGraph: {
      title,
      description,
      url: "https://www.summitbuildings.com/types/deluxe-storage-cabins",
      images: [OG_IMAGE],
    },
  };
}

export default async function DeluxeStorageCabinsPage() {
  const data = await fetchPageContent("deluxe-storage-cabins");
  const cmsContent = data?.mainContent as Record<string, any> | null;

  const initialContent = mergeCategoryInitialContent(
    deluxeStorageCabinsDefaults,
    cmsContent
  );
  const resolvedMetaTitle = resolveDeluxeMetaTitle(
    initialContent.metaTitle,
    deluxeStorageCabinsDefaults.metaTitle
  );

  return (
    <>
      <JsonLdScript data={getBreadcrumbJsonLd([
        { name: "Home", url: "/" },
        { name: "Our Models", url: "/types" },
        { name: "Deluxe Storage & Cabins", url: "/types/deluxe-storage-cabins" },
      ])} />
      <JsonLdScript
        data={getCategoryJsonLd({
          name: resolvedMetaTitle,
          description: initialContent.metaDescription,
          url: "/types/deluxe-storage-cabins",
          items: [
            { name: "Pro Utility Shed", url: "/styles/pro-utility-shed" },
            { name: "Pro Lofted Barn", url: "/styles/pro-lofted-barn" },
            { name: "Cabin", url: "/styles/cabin" },
            { name: "Barn Cabin", url: "/styles/barn-cabin" },
            { name: "Modern Shed", url: "/styles/modern-shed" },
          ],
        })}
      />
      <DeluxeStorageCabinsPageClient initialContent={initialContent} />
    </>
  );
}
