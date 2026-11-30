import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { after, test } from 'node:test';
import esbuild from 'esbuild';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const nodeRequire = createRequire(import.meta.url);
const REPO_ROOT = process.cwd();
const CACHE_PARENT = path.join(REPO_ROOT, 'node_modules/.cache');
fs.mkdirSync(CACHE_PARENT, { recursive: true });
const TMP_DIR = fs.mkdtempSync(path.join(CACHE_PARENT, 'summit-s2-s5-'));

after(() => {
  fs.rmSync(TMP_DIR, { recursive: true, force: true });
});

const S4_HOME_TITLE =
  'Storage Sheds, Portable Buildings & Cabins in Farmington, MO | Summit';
const S4_HOME_DESCRIPTION =
  'Hand-crafted storage sheds, portable buildings, garages & cabins in Farmington, MO. Free delivery within 50 miles across MO, IL, KY & AR. Get a free quote today.';
const LEGACY_HOME_BRAND_TITLE =
  'Summit Portable Buildings | Built The Old Fashioned Way';
const LEGACY_HOME_MO_TITLE =
  'Storage Sheds & Portable Buildings in Missouri | Summit';
const LEGACY_HOME_DESCRIPTION =
  'Shop affordable storage sheds, barns, cabins & garages hand-crafted in the USA. Free delivery in MO, IL, KY & AR. Get a free quote today!';
const S4_DELUXE_TITLE =
  'Cabins, Tiny Homes & Deluxe Storage Sheds | Summit Portable Buildings';

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");
}

function extractH1Text(html: string): string {
  const match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  assert.ok(match, `Expected an <h1> element in rendered HTML: ${html.slice(0, 400)}`);
  return decodeHtmlEntities(
    match[1]
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim(),
  );
}

let cachedBundle: Record<string, any> | null = null;

async function loadTestBundle() {
  if (cachedBundle) return cachedBundle;

  const wrapperStubPath = path.join(TMP_DIR, 'wrapper-stub.tsx');
  const nextLinkStubPath = path.join(TMP_DIR, 'next-link-stub.cjs');
  const nextNavStubPath = path.join(TMP_DIR, 'next-nav-stub.cjs');
  const supabaseServerStubPath = path.join(TMP_DIR, 'supabase-server-stub.cjs');
  const entryPath = path.join(TMP_DIR, 'entry.tsx');
  const outPath = path.join(TMP_DIR, 'bundle.cjs');

  fs.writeFileSync(
    wrapperStubPath,
    `import React from 'react';
export const __wrapperControl = { isEditMode: false, contentOverride: null };
export function EditablePageWrapper({ children, defaultContent }) {
  const content = __wrapperControl.contentOverride ?? defaultContent;
  return React.createElement(
    React.Fragment,
    null,
    typeof children === 'function'
      ? children({
          content,
          isEditMode: __wrapperControl.isEditMode,
          updateField: () => {},
          updateDynamicField: () => {},
        })
      : children,
  );
}
`,
  );

  fs.writeFileSync(
    nextLinkStubPath,
    `const React = require('react');
function Link({ href, children, ...rest }) {
  return React.createElement('a', { href: typeof href === 'string' ? href : String(href), ...rest }, children);
}
module.exports = Link;
module.exports.default = Link;
`,
  );

  fs.writeFileSync(
    nextNavStubPath,
    `module.exports = {
  usePathname() { return '/styles/budget-pro-utility'; },
  useSearchParams() { return new URLSearchParams(); },
  useRouter() { return { push() {} }; },
};
`,
  );

  fs.writeFileSync(
    supabaseServerStubPath,
    `const __supabaseControl = { pageResult: null };
async function fetchPageContent() {
  return __supabaseControl.pageResult;
}
module.exports = { __supabaseControl, fetchPageContent };
`,
  );

  fs.writeFileSync(
    entryPath,
    `export { default as LocationPageClient } from '@/components/LocationPageClient';
export { default as ProductHero } from '@/components/ProductHero';
export { PrivacyPolicyView } from '@/components/PrivacyPolicyView';
export { default as PrivacyPolicyEditable } from '@/components/PrivacyPolicyEditable';
export { default as BasicStoragePageClient } from '@/app/(public)/types/basic-storage/BasicStoragePageClient';
export { default as DeluxeStorageCabinsPageClient } from '@/app/(public)/types/deluxe-storage-cabins/DeluxeStorageCabinsPageClient';
export { default as GaragesCarportsPageClient } from '@/app/(public)/types/garages-carports/GaragesCarportsPageClient';
export { generateMetadata as generateHomeMetadata } from '@/app/(public)/page';
export { homeDefaults } from '@/data/defaults/homeDefaults';
export {
  farmingtonDefaults,
  bonneTerreDefaults,
  deslogeDefaults,
  festusDefaults,
  perryvilleDefaults,
  potosiDefaults,
} from '@/data/defaults/locationDefaults';
export { privacyPolicyDefaults } from '@/data/defaults/privacyPolicyDefaults';
export { basicStorageDefaults } from '@/data/defaults/basicStorageDefaults';
export { deluxeStorageCabinsDefaults } from '@/data/defaults/deluxeStorageCabinsDefaults';
export { garagesCarportsDefaults } from '@/data/defaults/garagesCarportsDefaults';
export { __wrapperControl } from '@/components/admin/EditablePageWrapper';
export { __supabaseControl } from '@/lib/supabase/server';
export {
  formatDisplayWebsiteUrl,
  mergeCategoryInitialContent,
  normalizeWebsiteUrl,
  resolveDeluxeMetaTitle,
  resolveHomeMeta,
} from '@/lib/seo-overrides';
`,
  );

  await esbuild.build({
    entryPoints: [entryPath],
    outfile: outPath,
    bundle: true,
    format: 'cjs',
    platform: 'node',
    jsx: 'automatic',
    external: ['react', 'react-dom', 'react-dom/server'],
    plugins: [
      {
        name: 's2-s5-aliases',
        setup(build) {
          build.onResolve({ filter: /^next\/link$/ }, () => ({ path: nextLinkStubPath }));
          build.onResolve({ filter: /^next\/navigation$/ }, () => ({ path: nextNavStubPath }));
          build.onResolve({ filter: /^@\/components\/admin\/EditablePageWrapper$/ }, () => ({
            path: wrapperStubPath,
          }));
          build.onResolve({ filter: /^@\/lib\/supabase\/server$/ }, () => ({
            path: supabaseServerStubPath,
          }));
          build.onResolve({ filter: /^@\// }, (args) => {
            const base = path.join(REPO_ROOT, args.path.slice(2));
            for (const ext of ['', '.ts', '.tsx', '.js', '.jsx', '/index.ts', '/index.tsx']) {
              const candidate = base + ext;
              if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
                return { path: candidate };
              }
            }
            return { path: base };
          });
        },
      },
    ],
  });

  cachedBundle = nodeRequire(outPath);
  return cachedBundle!;
}

test('Item 1: LocationPageClient upgrades legacy Farmington H1 in public mode, preserves raw CMS in edit mode, and keeps 5 sibling town H1s unchanged', async () => {
  const b = await loadTestBundle();
  const legacyFarmingtonDefaults = {
    ...b.farmingtonDefaults,
    heroHeading: 'Quality Storage Buildings in Farmington',
  };

  // Public mode: legacy CMS heading must upgrade to the S4 Farmington H1
  b.__wrapperControl.isEditMode = false;
  b.__wrapperControl.contentOverride = null;
  const publicHtml = renderToStaticMarkup(
    React.createElement(b.LocationPageClient, {
      slug: 'farmington-mo',
      defaults: legacyFarmingtonDefaults,
    }),
  );
  assert.equal(
    extractH1Text(publicHtml),
    'Storage Sheds & Portable Buildings in Farmington, MO',
  );

  // Edit mode: raw CMS heading stays untouched
  b.__wrapperControl.isEditMode = true;
  const editHtml = renderToStaticMarkup(
    React.createElement(b.LocationPageClient, {
      slug: 'farmington-mo',
      defaults: legacyFarmingtonDefaults,
    }),
  );
  assert.ok(
    editHtml.includes('Quality Storage Buildings in Farmington'),
    'Edit mode must keep raw CMS Farmington heroHeading untouched',
  );
  assert.equal(
    editHtml.includes('Storage Sheds &amp; Portable Buildings in Farmington, MO'),
    false,
    'Edit mode must not overwrite raw CMS Farmington heroHeading',
  );

  // Sibling towns locked to exact literal headings
  b.__wrapperControl.isEditMode = false;
  const siblingCases: Array<[string, any, string]> = [
    [
      'bonne-terre-mo',
      b.bonneTerreDefaults,
      'Storage Sheds & Portable Buildings in Bonne Terre, MO',
    ],
    [
      'desloge-mo',
      b.deslogeDefaults,
      'Storage Sheds & Portable Buildings in Desloge, MO',
    ],
    [
      'festus-mo',
      b.festusDefaults,
      'Storage Sheds & Portable Buildings in Festus, MO',
    ],
    [
      'perryville-mo',
      b.perryvilleDefaults,
      'Storage Sheds & Portable Buildings in Perryville, MO',
    ],
    [
      'potosi-mo',
      b.potosiDefaults,
      'Storage Sheds & Portable Buildings in Potosi, MO',
    ],
  ];

  for (const [slug, defaults, expectedH1] of siblingCases) {
    const html = renderToStaticMarkup(
      React.createElement(b.LocationPageClient, { slug, defaults }),
    );
    assert.equal(
      extractH1Text(html),
      expectedH1,
      `Sibling town ${slug} hero heading changed unexpectedly`,
    );
  }
});

test('Item 2: resolveHomeMeta and app/(public)/page.tsx generateMetadata upgrade legacy CMS title/description while preserving custom values', async () => {
  const b = await loadTestBundle();

  assert.equal(b.homeDefaults.metaTitle, S4_HOME_TITLE);
  assert.equal(b.homeDefaults.metaDescription, S4_HOME_DESCRIPTION);

  // Direct helper coverage (all 7 cases)
  assert.deepEqual(
    b.resolveHomeMeta(LEGACY_HOME_BRAND_TITLE, LEGACY_HOME_DESCRIPTION, b.homeDefaults),
    { title: S4_HOME_TITLE, description: S4_HOME_DESCRIPTION },
  );
  assert.deepEqual(
    b.resolveHomeMeta(LEGACY_HOME_MO_TITLE, 'Custom Home Description', b.homeDefaults),
    { title: S4_HOME_TITLE, description: 'Custom Home Description' },
  );
  assert.deepEqual(b.resolveHomeMeta('', '', b.homeDefaults), {
    title: S4_HOME_TITLE,
    description: S4_HOME_DESCRIPTION,
  });
  assert.deepEqual(
    b.resolveHomeMeta('Custom Home Title', 'Custom Home Description', b.homeDefaults),
    { title: 'Custom Home Title', description: 'Custom Home Description' },
  );

  // Case A: app/(public)/page.tsx generateMetadata with legacy brand title + legacy description
  b.__supabaseControl.pageResult = {
    mainContent: {
      metaTitle: LEGACY_HOME_BRAND_TITLE,
      metaDescription: LEGACY_HOME_DESCRIPTION,
    },
  };
  const metaA = await b.generateHomeMetadata();
  assert.equal(metaA.title.absolute, S4_HOME_TITLE);
  assert.equal(metaA.openGraph.title, S4_HOME_TITLE);
  assert.equal(metaA.description, S4_HOME_DESCRIPTION);
  assert.equal(metaA.openGraph.description, S4_HOME_DESCRIPTION);

  // Case B: legacy Missouri title + custom description
  b.__supabaseControl.pageResult = {
    mainContent: {
      metaTitle: LEGACY_HOME_MO_TITLE,
      metaDescription: 'Custom Home Description',
    },
  };
  const metaB = await b.generateHomeMetadata();
  assert.equal(metaB.title.absolute, S4_HOME_TITLE);
  assert.equal(metaB.openGraph.title, S4_HOME_TITLE);
  assert.equal(metaB.description, 'Custom Home Description');
  assert.equal(metaB.openGraph.description, 'Custom Home Description');

  // Case C: null CMS row
  b.__supabaseControl.pageResult = null;
  const metaC = await b.generateHomeMetadata();
  assert.equal(metaC.title.absolute, S4_HOME_TITLE);
  assert.equal(metaC.openGraph.title, S4_HOME_TITLE);
  assert.equal(metaC.description, S4_HOME_DESCRIPTION);
  assert.equal(metaC.openGraph.description, S4_HOME_DESCRIPTION);
});

test('Item 3: ProductHero normalizes legacy CMS garbled pairs in public mode, preserves raw fields in edit mode, and leaves non-legacy controls untouched', async () => {
  const b = await loadTestBundle();
  const baseProps = {
    backPath: { path: '/styles', label: 'Back to Styles' },
    description: 'Test description',
    image: 'https://res.cloudinary.com/dwhwbbbev/image/upload/test.jpg',
    imageAlt: 'Test alt',
  };

  const legacyCases: Array<{
    title: string;
    titleHighlight: string;
    titlePosition: 'before' | 'after' | 'only';
    expected: string;
  }> = [
    {
      title: 'BUDGET PRO -',
      titleHighlight: 'UTILITY',
      titlePosition: 'before',
      expected: 'Budget Pro Utility Shed',
    },
    {
      title: 'BUDGET PRO -',
      titleHighlight: 'LOFTED BARN',
      titlePosition: 'before',
      expected: 'Budget Pro Lofted Barn',
    },
    {
      title: 'PRO -',
      titleHighlight: 'LOFTED BARN',
      titlePosition: 'before',
      expected: 'Pro Lofted Barn',
    },
    {
      title: 'CABIN',
      titleHighlight: 'SUMMIT',
      titlePosition: 'after',
      expected: 'Summit Cabin',
    },
    {
      title: 'SUMMIT',
      titleHighlight: 'CABIN',
      titlePosition: 'after',
      expected: 'Summit Cabin',
    },
  ];

  for (const tc of legacyCases) {
    // Public mode
    const publicHtml = renderToStaticMarkup(
      React.createElement(b.ProductHero, {
        ...baseProps,
        title: tc.title,
        titleHighlight: tc.titleHighlight,
        titlePosition: tc.titlePosition,
        isEditMode: false,
      }),
    );
    assert.equal(extractH1Text(publicHtml), tc.expected);

    // Edit mode keeps raw CMS strings untouched
    const editHtml = renderToStaticMarkup(
      React.createElement(b.ProductHero, {
        ...baseProps,
        title: tc.title,
        titleHighlight: tc.titleHighlight,
        titlePosition: tc.titlePosition,
        isEditMode: true,
        onUpdateField: () => {},
      }),
    );
    assert.ok(
      editHtml.includes(tc.title) && editHtml.includes(tc.titleHighlight),
      `Edit mode must preserve raw CMS title "${tc.title}" and highlight "${tc.titleHighlight}"`,
    );
  }

  // Non-legacy control stays unchanged
  const garageHtml = renderToStaticMarkup(
    React.createElement(b.ProductHero, {
      ...baseProps,
      title: '',
      titleHighlight: 'GARAGE',
      titlePosition: 'only',
      isEditMode: false,
    }),
  );
  assert.equal(extractH1Text(garageHtml), 'GARAGE');
});

test('Item 4: resolveDeluxeMetaTitle upgrades legacy & empty titles and preserves custom CMS titles', async () => {
  const b = await loadTestBundle();
  assert.equal(
    b.resolveDeluxeMetaTitle(
      'Deluxe Storage & Cabins | Summit Portable Buildings',
      S4_DELUXE_TITLE,
    ),
    S4_DELUXE_TITLE,
  );
  assert.equal(b.resolveDeluxeMetaTitle('', S4_DELUXE_TITLE), S4_DELUXE_TITLE);
  assert.equal(b.resolveDeluxeMetaTitle(undefined, S4_DELUXE_TITLE), S4_DELUXE_TITLE);
  assert.equal(
    b.resolveDeluxeMetaTitle('Custom Deluxe Title', S4_DELUXE_TITLE),
    'Custom Deluxe Title',
  );
});

test('Item 6: PrivacyPolicyView and PrivacyPolicyEditable render idempotent www.summitbuildings.com without www.www.', async () => {
  const b = await loadTestBundle();
  b.__wrapperControl.isEditMode = false;
  b.__wrapperControl.contentOverride = null;

  assert.equal(
    b.formatDisplayWebsiteUrl('https://www.summitbuildings.com'),
    'www.summitbuildings.com',
  );
  assert.equal(
    b.formatDisplayWebsiteUrl('https://summitbuildings.com'),
    'www.summitbuildings.com',
  );
  assert.equal(
    b.normalizeWebsiteUrl('https://summitbuildings.com', 'https://www.summitbuildings.com'),
    'https://www.summitbuildings.com',
  );

  for (const url of ['https://www.summitbuildings.com', 'https://summitbuildings.com']) {
    const content = { ...b.privacyPolicyDefaults, contactWebsiteUrl: url };

    const viewHtml = renderToStaticMarkup(
      React.createElement(b.PrivacyPolicyView, { content }),
    );
    assert.ok(
      viewHtml.includes('href="https://www.summitbuildings.com"'),
      `PrivacyPolicyView (${url}) must render canonical www href`,
    );
    assert.ok(
      viewHtml.includes('>www.summitbuildings.com<'),
      `PrivacyPolicyView (${url}) must render visible www.summitbuildings.com`,
    );
    assert.equal(
      viewHtml.includes('www.www.'),
      false,
      `PrivacyPolicyView (${url}) must never emit www.www.`,
    );

    const editableHtml = renderToStaticMarkup(
      React.createElement(b.PrivacyPolicyEditable, { initialContent: content }),
    );
    assert.ok(
      editableHtml.includes('>www.summitbuildings.com<'),
      `PrivacyPolicyEditable (${url}) must render visible www.summitbuildings.com`,
    );
    assert.equal(
      editableHtml.includes('www.www.'),
      false,
      `PrivacyPolicyEditable (${url}) must never emit www.www.`,
    );
  }
});

test('Item 8: /types/* page clients wire server initialContent into SSR <h1>/CTA and ignore empty CMS strings', async () => {
  const b = await loadTestBundle();
  b.__wrapperControl.isEditMode = false;
  b.__wrapperControl.contentOverride = null;

  const pages: Array<[string, any, any]> = [
    ['basic-storage', b.BasicStoragePageClient, b.basicStorageDefaults],
    [
      'deluxe-storage-cabins',
      b.DeluxeStorageCabinsPageClient,
      b.deluxeStorageCabinsDefaults,
    ],
    ['garages-carports', b.GaragesCarportsPageClient, b.garagesCarportsDefaults],
  ];

  for (const [slug, Component, defaults] of pages) {
    const cmsQuickNavTitle = `CMS Custom Heading (${slug})`;
    const cmsCtaHeading = `CMS Custom CTA (${slug})`;
    const mergedWithCustom = b.mergeCategoryInitialContent(defaults, {
      quickNavTitle: cmsQuickNavTitle,
      ctaHeading: cmsCtaHeading,
    });
    const customHtml = renderToStaticMarkup(
      React.createElement(Component, { initialContent: mergedWithCustom }),
    );
    assert.equal(extractH1Text(customHtml), cmsQuickNavTitle);
    assert.ok(
      customHtml.includes(cmsCtaHeading),
      `${slug} must render CMS-only ctaHeading in SSR HTML`,
    );

    // Empty CMS strings must fall back to non-empty defaults
    const mergedWithEmpty = b.mergeCategoryInitialContent(defaults, {
      quickNavTitle: '',
      ctaHeading: '',
      ctaDescription: '',
    });
    assert.equal(mergedWithEmpty.quickNavTitle, defaults.quickNavTitle);
    assert.equal(mergedWithEmpty.ctaHeading, defaults.ctaHeading);
    assert.equal(mergedWithEmpty.ctaDescription, defaults.ctaDescription);

    const fallbackHtml = renderToStaticMarkup(
      React.createElement(Component, { initialContent: mergedWithEmpty }),
    );
    assert.equal(extractH1Text(fallbackHtml), defaults.quickNavTitle);
  }
});
