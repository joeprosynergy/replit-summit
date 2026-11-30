"use client";

import React from 'react';
import Link from 'next/link';
import { InlineEditable } from '@/components/admin/InlineEditable';
import { LOCATION_CITY_LINKS } from '@/data/defaults/locationDefaults';

interface LocationCityTextProps {
  city: string;
  fieldName: string;
  onChange: (value: string) => void;
  isEditMode: boolean;
  currentSlug?: string;
  className?: string;
  linkClassName?: string;
}

/**
 * Renders a city label inside a service-area city list.
 * - In admin edit mode: renders plain InlineEditable with NO wrapping <a>.
 * - In public view: renders a Next.js <Link> when the exact city name has a
 *   dedicated location page and is not the current page itself.
 */
export function LocationCityText({
  city,
  fieldName,
  onChange,
  isEditMode,
  currentSlug,
  className,
  linkClassName,
}: LocationCityTextProps) {
  if (isEditMode) {
    return (
      <InlineEditable
        value={city}
        fieldName={fieldName}
        onChange={onChange}
        isEditMode={true}
        className={className}
        as="span"
      />
    );
  }

  const targetHref = LOCATION_CITY_LINKS[city.trim()];
  const currentHref = currentSlug ? `/${currentSlug.replace(/^\/+/, '')}` : '';

  if (targetHref && targetHref !== currentHref) {
    return (
      <Link
        href={targetHref}
        className={linkClassName || `${className || ''} underline-offset-4 hover:underline`.trim()}
      >
        {city}
      </Link>
    );
  }

  return <span className={className}>{city}</span>;
}
