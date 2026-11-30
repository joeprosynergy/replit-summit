"use client";

import { lazy, Suspense } from "react";
import { useOptionalAdminAuth } from "@/contexts/useOptionalAdminAuth";
import { useCMSContent } from "@/hooks/useCMSContent";
import { ContactUsView } from "@/components/ContactUsView";

const ContactUsEditable = lazy(() => import("@/components/ContactUsEditable"));

interface ContactUsPageClientProps {
  initialContent: any;
}

export default function ContactUsPageClient({
  initialContent,
}: ContactUsPageClientProps) {
  const { isAdmin } = useOptionalAdminAuth();
  const { content } = useCMSContent("contact-us", initialContent);

  // Render the server-provided content immediately (initialContent is already the CMS content
  // merged with defaults), so the initial HTML contains the real page instead of "Loading...".
  // useCMSContent still refreshes from the CMS after mount.

  if (isAdmin) {
    return (
      <Suspense fallback={<ContactUsView content={content} />}>
        <ContactUsEditable initialContent={content} />
      </Suspense>
    );
  }

  return <ContactUsView content={content} />;
}
