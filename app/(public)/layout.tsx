import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CatalogPopup from "@/components/CatalogPopup";
import { fetchNavigationConfig } from "@/lib/supabase/server";

// Enable ISR for public routes so Next.js Full Route Cache and <Link> prefetching work.
// Admin CMS updates propagate automatically within 60 seconds (and admins fetch live when logged in).
export const revalidate = 60;

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navConfig = await fetchNavigationConfig();

  return (
    <>
      <Header serverConfig={navConfig?.headerConfig ?? null} />
      <main>{children}</main>
      <Footer serverConfig={navConfig?.footerConfig ?? null} />
      <CatalogPopup />
    </>
  );
}
