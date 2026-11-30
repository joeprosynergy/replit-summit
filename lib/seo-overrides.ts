/**
 * Pure SEO normalization & legacy CMS upgrade helpers.
 * Keeps live Supabase CMS rows compatible with S2/S4/S5 SEO fixes
 * without mutating CMS records or overriding future custom admin edits.
 */

const LEGACY_FARMINGTON_HEADINGS = new Set([
  "quality storage buildings in farmington",
]);

export function resolveFarmingtonHeroHeading(
  heading: string | undefined | null,
  fallback: string
): string {
  const trimmed = typeof heading === "string" ? heading.trim() : "";
  if (!trimmed || LEGACY_FARMINGTON_HEADINGS.has(trimmed.toLowerCase())) {
    return fallback;
  }
  return heading as string;
}

const LEGACY_HOME_META_TITLES = new Set([
  "summit portable buildings | built the old fashioned way",
  "storage sheds & portable buildings in missouri | summit",
]);

const LEGACY_HOME_META_DESCRIPTIONS = new Set([
  "shop affordable storage sheds, barns, cabins & garages hand-crafted in the usa. free delivery in mo, il, ky & ar. get a free quote today!",
]);

export function resolveHomeMeta(
  cmsTitle: string | undefined | null,
  cmsDescription: string | undefined | null,
  defaults: { metaTitle: string; metaDescription: string }
): { title: string; description: string } {
  const trimmedTitle = typeof cmsTitle === "string" ? cmsTitle.trim() : "";
  const title =
    !trimmedTitle || LEGACY_HOME_META_TITLES.has(trimmedTitle.toLowerCase())
      ? defaults.metaTitle
      : (cmsTitle as string);

  const trimmedDescription =
    typeof cmsDescription === "string" ? cmsDescription.trim() : "";
  const description =
    !trimmedDescription ||
    LEGACY_HOME_META_DESCRIPTIONS.has(trimmedDescription.toLowerCase())
      ? defaults.metaDescription
      : (cmsDescription as string);

  return { title, description };
}

const LEGACY_DELUXE_META_TITLES = new Set([
  "deluxe storage & cabins",
  "deluxe storage & cabins | summit portable buildings",
]);

export function resolveDeluxeMetaTitle(
  cmsTitle: string | undefined | null,
  fallback: string
): string {
  const trimmed = typeof cmsTitle === "string" ? cmsTitle.trim() : "";
  if (!trimmed || LEGACY_DELUXE_META_TITLES.has(trimmed.toLowerCase())) {
    return fallback;
  }
  return cmsTitle as string;
}

export type ProductHeroTitleInput = {
  title: string;
  titleHighlight: string;
  titlePosition?: "before" | "after" | "only";
};

export type NormalizedProductHeroTitle = {
  title: string;
  titleHighlight: string;
  titlePosition: "before" | "after" | "only";
};

const LEGACY_PRODUCT_HERO_TITLES: Record<string, NormalizedProductHeroTitle> = {
  "budget pro -|utility": {
    title: "Budget Pro",
    titleHighlight: "Utility Shed",
    titlePosition: "after",
  },
  "budget pro -|lofted barn": {
    title: "Budget Pro",
    titleHighlight: "Lofted Barn",
    titlePosition: "after",
  },
  "pro -|lofted barn": {
    title: "Pro",
    titleHighlight: "Lofted Barn",
    titlePosition: "after",
  },
  "cabin|summit": {
    title: "Summit",
    titleHighlight: "Cabin",
    titlePosition: "after",
  },
  "summit|cabin": {
    title: "Summit",
    titleHighlight: "Cabin",
    titlePosition: "after",
  },
};

export function normalizeProductHeroTitle(
  input: ProductHeroTitleInput
): NormalizedProductHeroTitle {
  const title = typeof input.title === "string" ? input.title : "";
  const titleHighlight =
    typeof input.titleHighlight === "string" ? input.titleHighlight : "";
  const titlePosition = input.titlePosition ?? "after";

  const key = `${title.trim().toLowerCase()}|${titleHighlight.trim().toLowerCase()}`;
  const replacement = LEGACY_PRODUCT_HERO_TITLES[key];
  if (replacement) {
    return replacement;
  }

  return {
    title,
    titleHighlight,
    titlePosition,
  };
}

export function normalizeWebsiteUrl(
  url: string | undefined | null,
  fallback: string
): string {
  const trimmed = typeof url === "string" ? url.trim() : "";
  if (!trimmed) return fallback;
  if (/^https?:\/\/summitbuildings\.com\/?$/i.test(trimmed)) {
    return "https://www.summitbuildings.com";
  }
  return trimmed;
}

export function formatDisplayWebsiteUrl(url: string | undefined | null): string {
  const trimmed = typeof url === "string" ? url.trim() : "";
  if (!trimmed) return "";
  const withoutProtocol = trimmed.replace(/^https?:\/\//i, "").replace(/\/+$/, "");
  if (!withoutProtocol) return "";
  return /^www\./i.test(withoutProtocol)
    ? withoutProtocol
    : `www.${withoutProtocol}`;
}

export function mergeCategoryInitialContent<T extends Record<string, unknown>>(
  defaults: T,
  cmsContent: Record<string, unknown> | null | undefined
): T {
  if (!cmsContent || typeof cmsContent !== "object") {
    return { ...defaults };
  }

  const merged: Record<string, unknown> = { ...defaults };
  for (const [key, value] of Object.entries(cmsContent)) {
    if (value === null || value === undefined) continue;
    if (typeof value === "string" && value.trim() === "") continue;
    if (Array.isArray(value) && value.length === 0) continue;
    merged[key] = value;
  }
  return merged as T;
}
