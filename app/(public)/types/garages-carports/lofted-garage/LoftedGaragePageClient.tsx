"use client";

import { useOptionalAdminAuth } from "@/contexts/useOptionalAdminAuth";
import { useCMSContent } from "@/hooks/useCMSContent";
import { ProductPageView } from "@/components/ProductPageView";
import type { ProductPageConfig } from "@/data/defaults/productPageTypes";
import { lazy, Suspense } from "react";

const ProductPageEditable = lazy(() => import("@/components/ProductPageEditable"));

interface LoftedGaragePageClientProps {
  initialContent: any;
  config: ProductPageConfig;
}

export default function LoftedGaragePageClient({ initialContent, config }: LoftedGaragePageClientProps) {
  const { isAdmin } = useOptionalAdminAuth();
  const { content } = useCMSContent("lofted-garage", initialContent);

  if (isAdmin) {
    return (
      <Suspense fallback={<ProductPageView content={content} config={config} />}>
        <ProductPageEditable initialContent={content} config={config} />
      </Suspense>
    );
  }

  return <ProductPageView content={content} config={config} />;
}
