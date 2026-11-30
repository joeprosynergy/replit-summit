import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { after, afterEach, test } from 'node:test';
import esbuild from 'esbuild';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const nodeRequire = createRequire(import.meta.url);
const GA4_MEASUREMENT_ID = 'G-5EGJYGFPNK';

const REPO_ROOT = process.cwd();
const CACHE_PARENT = path.join(REPO_ROOT, 'node_modules/.cache');
fs.mkdirSync(CACHE_PARENT, { recursive: true });
const TMP_DIR = fs.mkdtempSync(path.join(CACHE_PARENT, 'summit-p0-p2-'));
after(() => {
  fs.rmSync(TMP_DIR, { recursive: true, force: true });
});

function makeStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(k: string) {
      return map.has(k) ? map.get(k)! : null;
    },
    key(i: number) {
      return Array.from(map.keys())[i] ?? null;
    },
    removeItem(k: string) {
      map.delete(k);
    },
    setItem(k: string, v: string) {
      map.set(k, String(v));
    },
  };
}

function isArgumentsObj(v: unknown): v is IArguments {
  return Object.prototype.toString.call(v) === '[object Arguments]';
}

function assertNoGoogleAdsLeak(dataLayer: unknown[]) {
  for (const item of dataLayer) {
    const serialized = isArgumentsObj(item)
      ? JSON.stringify(Array.from(item))
      : JSON.stringify(item);
    assert.equal(
      serialized.includes('AW-10834349342'),
      false,
      `Unexpected AW-10834349342 reference in dataLayer: ${serialized}`,
    );
  }
}

type ListenerEntry = {
  type: string;
  fn: (e: unknown) => void;
  capture: boolean;
};

function setupBrowserGlobals(pathname = '/farmington-mo') {
  const listeners: ListenerEntry[] = [];
  const localStorage = makeStorage();
  const sessionStorage = makeStorage();
  const dataLayer: unknown[] = [];
  const fetchCalls: Array<{ url: string; init?: RequestInit }> = [];

  const doc = {
    title: 'Summit Test',
    referrer: '',
    cookie: '',
    addEventListener(type: string, fn: (e: unknown) => void, opts?: boolean | AddEventListenerOptions) {
      const capture = typeof opts === 'boolean' ? opts : Boolean(opts?.capture);
      listeners.push({ type, fn, capture });
    },
    removeEventListener(type: string, fn: (e: unknown) => void, opts?: boolean | AddEventListenerOptions) {
      const capture = typeof opts === 'boolean' ? opts : Boolean(opts?.capture);
      const idx = listeners.findIndex(
        (l) => l.type === type && l.fn === fn && l.capture === capture,
      );
      if (idx >= 0) listeners.splice(idx, 1);
    },
  };

  const win: Record<string, unknown> = {
    dataLayer,
    location: {
      href: `https://www.summitbuildings.com${pathname}`,
      pathname,
      search: '',
    },
    localStorage,
    sessionStorage,
    document: doc,
  };
  delete win.gtag;

  const mockFetch = async (url: unknown, init?: RequestInit) => {
    fetchCalls.push({ url: String(url), init });
    return new Response('{}', { status: 200 });
  };

  const orig = {
    window: (globalThis as Record<string, unknown>).window,
    document: (globalThis as Record<string, unknown>).document,
    localStorage: (globalThis as Record<string, unknown>).localStorage,
    sessionStorage: (globalThis as Record<string, unknown>).sessionStorage,
    Element: (globalThis as Record<string, unknown>).Element,
    fetch: globalThis.fetch,
    setTimeout: globalThis.setTimeout,
  };

  Object.assign(globalThis, {
    window: win,
    document: doc,
    localStorage,
    sessionStorage,
    fetch: mockFetch,
    setTimeout: ((fn: (...a: unknown[]) => void) => {
      // Do not keep event loop open with 1.5s timers after test assertions
      void fn;
      return 0 as unknown as ReturnType<typeof setTimeout>;
    }) as typeof setTimeout,
  });

  const restore = () => {
    for (const [k, v] of Object.entries(orig)) {
      if (v === undefined) {
        delete (globalThis as Record<string, unknown>)[k];
      } else {
        (globalThis as Record<string, unknown>)[k] = v;
      }
    }
  };

  return { win, doc, listeners, dataLayer, fetchCalls, localStorage, sessionStorage, restore };
}

let activeRestore: (() => void) | null = null;
afterEach(() => {
  if (activeRestore) {
    activeRestore();
    activeRestore = null;
  }
});

// ---- 1. Phone click capture test (real click + error isolation) ----

test('initPhoneClickCapture sends /api/phone-click AND GA4 click_number beacon without defining window.gtag, and isolates GA4 throws', async () => {
  const env = setupBrowserGlobals('/farmington-mo');
  activeRestore = env.restore;

  class FakeElement {
    private attrs: Record<string, string>;
    constructor(attrs: Record<string, string>) {
      this.attrs = attrs;
    }
    getAttribute(name: string) {
      return this.attrs[name] ?? null;
    }
    closest(selector: string) {
      if (selector === 'a[href^="tel:"]' && (this.attrs.href || '').startsWith('tel:')) {
        return this;
      }
      return null;
    }
  }
  (globalThis as Record<string, unknown>).Element = FakeElement;

  const phoneBundlePath = path.join(TMP_DIR, 'phone-click-capture.cjs');
  await esbuild.build({
    entryPoints: [path.join(REPO_ROOT, 'lib/phone-click-capture.ts')],
    outfile: phoneBundlePath,
    bundle: true,
    format: 'cjs',
    platform: 'node',
    alias: { '@': REPO_ROOT },
  });
  const mod = nodeRequire(phoneBundlePath);
  const cleanup = mod.initPhoneClickCapture();

  try {
    const clickListener = env.listeners.find((l) => l.type === 'click' && l.capture);
    assert.ok(clickListener, 'capture-phase click listener must be attached');

    const anchor = new FakeElement({ href: 'tel:5737474700' });
    clickListener.fn({ defaultPrevented: false, button: 0, target: anchor });

    assert.equal(env.fetchCalls.length, 1);
    assert.equal(env.fetchCalls[0].url, '/api/phone-click');
    assert.equal(env.fetchCalls[0].init?.keepalive, true);

    assert.equal(typeof env.win.gtag, 'undefined');
    assertNoGoogleAdsLeak(env.dataLayer);

    const argEntries = env.dataLayer.filter(isArgumentsObj);
    assert.equal(argEntries.length, 1, 'Expected exactly one Arguments entry for click_number');
    const [cmd, eventName, params] = Array.from(argEntries[0]);
    assert.equal(cmd, 'event');
    assert.equal(eventName, 'click_number');
    assert.deepEqual(params, {
      send_to: GA4_MEASUREMENT_ID,
      phone_number: '5737474700',
      page_path: '/farmington-mo',
      transport_type: 'beacon',
    });

    // Error isolation: if dataLayer.push throws, /api/phone-click MUST still run and handler must not throw
    env.fetchCalls.length = 0;
    env.win.dataLayer = {
      push() {
        throw new Error('dataLayer boom');
      },
    };
    assert.doesNotThrow(() => {
      clickListener.fn({ defaultPrevented: false, button: 0, target: anchor });
    });
    assert.equal(env.fetchCalls.length, 1, '/api/phone-click must still run when GA4 throws');
    assert.equal(env.fetchCalls[0].url, '/api/phone-click');
  } finally {
    cleanup();
  }
});

// ---- 2. All 4 real form components driven through real state transitions ----

async function bundleFormHarness() {
  const reactShimPath = path.join(TMP_DIR, 'react-hook-shim.cjs');
  const nextNavStubPath = path.join(TMP_DIR, 'next-nav-stub.cjs');
  const nextLinkStubPath = path.join(TMP_DIR, 'next-link-stub.cjs');
  const entryPath = path.join(TMP_DIR, 'forms-entry.tsx');
  const outPath = path.join(TMP_DIR, 'forms-bundle.cjs');

  fs.writeFileSync(
    reactShimPath,
    `const RealReact = require(${JSON.stringify(path.join(REPO_ROOT, 'node_modules/react/index.js'))});

const runtime = {
  states: [],
  refs: [],
  effects: [],
  stateIdx: 0,
  refIdx: 0,
  effectIdx: 0,
};

function __resetHooks() {
  runtime.states = [];
  runtime.refs = [];
  runtime.effects = [];
  runtime.stateIdx = 0;
  runtime.refIdx = 0;
  runtime.effectIdx = 0;
}

function __beginRender() {
  runtime.stateIdx = 0;
  runtime.refIdx = 0;
  runtime.effectIdx = 0;
}

function __runEffects() {
  const cleanups = [];
  for (const eff of runtime.effects) {
    if (!eff.ran) {
      eff.ran = true;
      const c = eff.fn();
      if (typeof c === 'function') cleanups.push(c);
    }
  }
  return () => { for (const c of cleanups) c(); };
}

function useState(initial) {
  const idx = runtime.stateIdx++;
  if (!(idx in runtime.states)) {
    runtime.states[idx] = typeof initial === 'function' ? initial() : initial;
  }
  const setState = (next) => {
    runtime.states[idx] = typeof next === 'function' ? next(runtime.states[idx]) : next;
  };
  return [runtime.states[idx], setState];
}

function useRef(initial) {
  const idx = runtime.refIdx++;
  if (!(idx in runtime.refs)) {
    runtime.refs[idx] = { current: initial };
  }
  return runtime.refs[idx];
}

function useEffect(fn) {
  const idx = runtime.effectIdx++;
  if (!(idx in runtime.effects)) {
    runtime.effects[idx] = { fn, ran: false };
  }
}

function useCallback(fn) { return fn; }
function useMemo(fn) { return fn(); }
function useContext(ctx) { return ctx?._currentValue; }
function useId() { return 'test-id'; }

const shim = {
  ...RealReact,
  useState,
  useRef,
  useEffect,
  useCallback,
  useMemo,
  useContext,
  useId,
  useLayoutEffect: useEffect,
  __resetHooks,
  __beginRender,
  __runEffects,
};
shim.default = shim;
module.exports = shim;
`,
  );

  fs.writeFileSync(
    nextNavStubPath,
    `module.exports = {
  usePathname() { return '/farmington-mo'; },
  useRouter() { return { push() {} }; },
};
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
    entryPath,
    `export { default as ContactForm } from '@/components/ContactForm';
export { default as QuickQuoteForm } from '@/components/QuickQuoteForm';
export { BuyersGuideGate } from '@/components/BuyersGuideGate';
export { BuyersGuideLinkInterceptor } from '@/components/BuyersGuideLinkInterceptor';
export { SITE_URL } from '@/lib/seo';
export { GA4_MEASUREMENT_ID as EXPORTED_GA4_ID } from '@/lib/ga4-events';
export { __resetHooks, __beginRender, __runEffects } from 'react';
`,
  );

  await esbuild.build({
    entryPoints: [entryPath],
    outfile: outPath,
    bundle: true,
    format: 'cjs',
    platform: 'node',
    jsx: 'automatic',
    plugins: [
      {
        name: 'test-aliases',
        setup(build) {
          build.onResolve({ filter: /^react$/ }, () => ({ path: reactShimPath }));
          build.onResolve({ filter: /^next\/navigation$/ }, () => ({ path: nextNavStubPath }));
          build.onResolve({ filter: /^next\/link$/ }, () => ({ path: nextLinkStubPath }));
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

  return nodeRequire(outPath);
}

type ElNode = { type: unknown; props?: Record<string, unknown> };

function walkTree(node: unknown, visit: (el: ElNode) => void) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const child of node) walkTree(child, visit);
    return;
  }
  const el = node as ElNode;
  if ('type' in el) {
    visit(el);
    if (el.props && 'children' in el.props) {
      walkTree(el.props.children, visit);
    }
  }
}

function findElement(root: unknown, pred: (el: ElNode) => boolean): ElNode {
  let found: ElNode | null = null;
  walkTree(root, (el) => {
    if (!found && pred(el)) found = el;
  });
  assert.ok(found, 'Expected element not found in rendered React tree');
  return found;
}

function findAllElements(root: unknown, pred: (el: ElNode) => boolean): ElNode[] {
  const out: ElNode[] = [];
  walkTree(root, (el) => {
    if (pred(el)) out.push(el);
  });
  return out;
}

function assertFormSubmissionDataLayer(
  env: ReturnType<typeof setupBrowserGlobals>,
  expectedFormType: string,
) {
  assert.ok(
    env.fetchCalls.length >= 1,
    `${expectedFormType}: expected mocked fetch to be called (validation must pass)`,
  );
  assert.equal(typeof env.win.gtag, 'undefined', `${expectedFormType}: window.gtag must stay undefined`);
  assertNoGoogleAdsLeak(env.dataLayer);

  const plainFormSubmits = env.dataLayer.filter(
    (entry) =>
      !isArgumentsObj(entry) &&
      typeof entry === 'object' &&
      entry !== null &&
      (entry as Record<string, unknown>).event === 'form_submit',
  );
  assert.equal(
    plainFormSubmits.length,
    1,
    `${expectedFormType}: expected EXACTLY ONE plain { event: 'form_submit' } entry, got ${JSON.stringify(plainFormSubmits)}`,
  );
  assert.deepEqual(plainFormSubmits[0], {
    event: 'form_submit',
    form_type: expectedFormType,
  });

  const argEntries = env.dataLayer.filter(isArgumentsObj);
  assert.equal(
    argEntries.length,
    1,
    `${expectedFormType}: expected EXACTLY ONE [object Arguments] contact_form entry`,
  );
  const [cmd, eventName, params] = Array.from(argEntries[0]);
  assert.equal(cmd, 'event');
  assert.equal(eventName, 'contact_form');
  assert.deepEqual(params, {
    send_to: GA4_MEASUREMENT_ID,
    form_type: expectedFormType,
    page_path: '/farmington-mo',
  });
}

test('all 4 form components (5 submission flows) preserve form_submit once and emit GA4 contact_form Arguments', async () => {
  const forms = await bundleFormHarness();

  // Helper to set an input by name or id and immediately re-render
  function driveInput(
    render: () => unknown,
    match: { name?: string; id?: string },
    value: string,
  ) {
    const tree = render();
    const el = findElement(
      tree,
      (n) =>
        typeof n.props?.onChange === 'function' &&
        ((match.name !== undefined && n.props?.name === match.name) ||
          (match.id !== undefined && n.props?.id === match.id)),
    );
    (el.props!.onChange as (e: unknown) => void)({
      target: { name: match.name ?? match.id, value },
    });
  }

  // --- Run 1: ContactForm (contact) ---
  {
    const env = setupBrowserGlobals('/farmington-mo');
    activeRestore = env.restore;
    forms.__resetHooks();
    const render = () => {
      forms.__beginRender();
      return forms.ContactForm({});
    };
    render();
    forms.__runEffects();

    driveInput(render, { name: 'name' }, 'Test Buyer');
    driveInput(render, { name: 'email' }, 'buyer@example.com');
    driveInput(render, { name: 'phone' }, '573-555-0100');
    driveInput(render, { name: 'zipCode' }, '63640');

    // Interest RadioGroup (first RadioGroup with onValueChange)
    const rg1 = findAllElements(render(), (n) => typeof n.props?.onValueChange === 'function');
    assert.ok(rg1.length >= 2, 'Expected interest and size RadioGroups on ContactForm');
    (rg1[0].props!.onValueChange as (v: string) => void)('storage-shed');

    // Size RadioGroup (second RadioGroup)
    const rg2 = findAllElements(render(), (n) => typeof n.props?.onValueChange === 'function');
    (rg2[1].props!.onValueChange as (v: string) => void)('medium');

    // Consent Checkbox
    const cb = findElement(
      render(),
      (n) => n.props?.id === 'consent' && typeof n.props?.onCheckedChange === 'function',
    );
    (cb.props!.onCheckedChange as (v: boolean) => void)(true);

    const formEl = findElement(render(), (n) => n.type === 'form' && typeof n.props?.onSubmit === 'function');
    await (formEl.props!.onSubmit as (e: unknown) => Promise<void>)({ preventDefault() {} });

    assertFormSubmissionDataLayer(env, 'contact');
    env.restore();
    activeRestore = null;
  }

  // --- Run 2: ContactForm (shed_move) ---
  {
    const env = setupBrowserGlobals('/farmington-mo');
    activeRestore = env.restore;
    forms.__resetHooks();
    const render = () => {
      forms.__beginRender();
      return forms.ContactForm({});
    };
    render();
    forms.__runEffects();

    driveInput(render, { name: 'name' }, 'Test Mover');
    driveInput(render, { name: 'email' }, 'mover@example.com');
    driveInput(render, { name: 'phone' }, '573-555-0100');
    driveInput(render, { name: 'zipCode' }, '63640');

    const rgInterest = findAllElements(render(), (n) => typeof n.props?.onValueChange === 'function')[0];
    (rgInterest.props!.onValueChange as (v: string) => void)('shed-move');

    driveInput(render, { name: 'pickupAddress' }, '100 Main St, Farmington, MO');
    driveInput(render, { name: 'dropoffAddress' }, '200 Oak St, Desloge, MO');
    driveInput(render, { name: 'shedSize' }, '10x16');
    driveInput(render, { name: 'payerName' }, 'Test Mover');

    // Billing address RadioGroup (second RadioGroup when shed-move is active)
    const rgsMove = findAllElements(render(), (n) => typeof n.props?.onValueChange === 'function');
    assert.ok(rgsMove.length >= 2, 'Expected billingAddressOption RadioGroup for shed_move');
    (rgsMove[1].props!.onValueChange as (v: string) => void)('pickup');

    const cb = findElement(
      render(),
      (n) => n.props?.id === 'consent' && typeof n.props?.onCheckedChange === 'function',
    );
    (cb.props!.onCheckedChange as (v: boolean) => void)(true);

    const formEl = findElement(render(), (n) => n.type === 'form' && typeof n.props?.onSubmit === 'function');
    await (formEl.props!.onSubmit as (e: unknown) => Promise<void>)({ preventDefault() {} });

    assertFormSubmissionDataLayer(env, 'shed_move');
    env.restore();
    activeRestore = null;
  }

  // --- Run 3: QuickQuoteForm (quick_quote) ---
  {
    const env = setupBrowserGlobals('/farmington-mo');
    activeRestore = env.restore;
    forms.__resetHooks();
    const render = () => {
      forms.__beginRender();
      return forms.QuickQuoteForm({});
    };
    render();
    forms.__runEffects();

    driveInput(render, { name: 'name' }, 'Test Quick');
    driveInput(render, { name: 'phone' }, '573-555-0100');
    driveInput(render, { name: 'email' }, 'quick@example.com');
    driveInput(render, { name: 'zipCode' }, '63640');

    const formEl = findElement(render(), (n) => n.type === 'form' && typeof n.props?.onSubmit === 'function');
    await (formEl.props!.onSubmit as (e: unknown) => Promise<void>)({ preventDefault() {} });

    assertFormSubmissionDataLayer(env, 'quick_quote');
    env.restore();
    activeRestore = null;
  }

  // --- Run 4: BuyersGuideGate (buyers_guide) ---
  {
    const env = setupBrowserGlobals('/farmington-mo');
    activeRestore = env.restore;
    forms.__resetHooks();
    const render = () => {
      forms.__beginRender();
      return forms.BuyersGuideGate({ children: React.createElement('div', null, 'Guide') });
    };
    render();
    forms.__runEffects();

    driveInput(render, { id: 'name' }, 'Test Guide');
    driveInput(render, { id: 'phone' }, '573-555-0100');
    driveInput(render, { id: 'email' }, 'guide@example.com');
    driveInput(render, { id: 'zipCode' }, '63640');

    const formEl = findElement(render(), (n) => n.type === 'form' && typeof n.props?.onSubmit === 'function');
    await (formEl.props!.onSubmit as (e: unknown) => Promise<void>)({ preventDefault() {} });

    assertFormSubmissionDataLayer(env, 'buyers_guide');
    assert.equal(env.localStorage.getItem('buyersGuideAccess'), 'true');
    env.restore();
    activeRestore = null;
  }

  // --- Run 5: BuyersGuideLinkInterceptor (buyers_guide) ---
  {
    const env = setupBrowserGlobals('/farmington-mo');
    activeRestore = env.restore;
    assert.equal(env.localStorage.getItem('buyersGuideAccess'), null, 'localStorage must be clean');
    forms.__resetHooks();
    const render = () => {
      forms.__beginRender();
      return forms.BuyersGuideLinkInterceptor({ children: React.createElement('div', null, 'App') });
    };
    render();
    const cleanupEffects = forms.__runEffects();

    // Trigger capture-phase click on an <a href="/buyers-guide"> so setIsOpen(true) mounts the dialog form
    const clickListener = env.listeners.find((l) => l.type === 'click' && l.capture);
    assert.ok(clickListener, 'BuyersGuideLinkInterceptor capture-phase click listener must exist');
    clickListener.fn({
      target: {
        closest(sel: string) {
          if (sel === 'a') {
            return { getAttribute: (a: string) => (a === 'href' ? '/buyers-guide' : null) };
          }
          return null;
        },
      },
      preventDefault() {},
      stopPropagation() {},
    });

    driveInput(render, { id: 'name' }, 'Test Interceptor');
    driveInput(render, { id: 'phone' }, '573-555-0100');
    driveInput(render, { id: 'email' }, 'intercept@example.com');
    driveInput(render, { id: 'zipCode' }, '63640');

    const formEl = findElement(render(), (n) => n.type === 'form' && typeof n.props?.onSubmit === 'function');
    await (formEl.props!.onSubmit as (e: unknown) => Promise<void>)({ preventDefault() {} });

    assertFormSubmissionDataLayer(env, 'buyers_guide');
    cleanupEffects();
    env.restore();
    activeRestore = null;
  }
});

// ---- 3. Render actual HomePageClient & LocationPageClient with isEditMode true & false ----

test('HomePageClient and LocationPageClient never wrap cities in <a> when isEditMode=true, and emit exact links when isEditMode=false (including live 12-city Farmington CMS)', async () => {
  const wrapperStubPath = path.join(TMP_DIR, 'editable-wrapper-stub.tsx');
  const nextLinkStubPath = path.join(TMP_DIR, 'clients-next-link.cjs');
  const nextNavStubPath = path.join(TMP_DIR, 'clients-next-nav.cjs');
  const clientsEntryPath = path.join(TMP_DIR, 'clients-entry.tsx');
  const clientsOutPath = path.join(TMP_DIR, 'clients-bundle.cjs');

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
  usePathname() { return '/'; },
  useRouter() { return { push() {} }; },
};
`,
  );

  fs.writeFileSync(
    clientsEntryPath,
    `export { default as HomePageClient } from '@/app/(public)/HomePageClient';
export { default as LocationPageClient } from '@/components/LocationPageClient';
export { homeDefaults } from '@/data/defaults/homeDefaults';
export { farmingtonDefaults } from '@/data/defaults/locationDefaults';
export { __wrapperControl } from '@/components/admin/EditablePageWrapper';
`,
  );

  await esbuild.build({
    entryPoints: [clientsEntryPath],
    outfile: clientsOutPath,
    bundle: true,
    format: 'cjs',
    platform: 'node',
    jsx: 'automatic',
    external: ['react', 'react-dom', 'react-dom/server'],
    plugins: [
      {
        name: 'client-render-aliases',
        setup(build) {
          build.onResolve({ filter: /^next\/link$/ }, () => ({ path: nextLinkStubPath }));
          build.onResolve({ filter: /^next\/navigation$/ }, () => ({ path: nextNavStubPath }));
          build.onResolve({ filter: /^@\/components\/admin\/EditablePageWrapper$/ }, () => ({
            path: wrapperStubPath,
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

  const clients = nodeRequire(clientsOutPath);

  function extractMissouriList(html: string): string {
    const m = html.match(/Missouri<\/h3><\/div><ul[^>]*>([\s\S]*?)<\/ul>/);
    assert.ok(m, 'Could not find Missouri city <ul> in HomePageClient markup');
    return m[1];
  }

  function extractCitiesWeServe(html: string): string {
    const m = html.match(/Cities We Serve<\/h3><div[^>]*>([\s\S]*?)<\/div><\/div><\/div><\/div><\/section>/);
    assert.ok(m, 'Could not find Cities We Serve container in LocationPageClient markup');
    return m[1];
  }

  // HomePageClient edit mode ON: ZERO <a> tags in Missouri city <ul>
  clients.__wrapperControl.isEditMode = true;
  clients.__wrapperControl.contentOverride = null;
  const homeEditHtml = renderToStaticMarkup(
    React.createElement(clients.HomePageClient, { initialContent: clients.homeDefaults }),
  );
  const homeEditUl = extractMissouriList(homeEditHtml);
  assert.equal(homeEditUl.includes('<a '), false, `HomePageClient edit mode must have zero <a> in city list: ${homeEditUl}`);

  // HomePageClient edit mode OFF: Farmington linked, Rolla plain text
  clients.__wrapperControl.isEditMode = false;
  const homePublicHtml = renderToStaticMarkup(
    React.createElement(clients.HomePageClient, { initialContent: clients.homeDefaults }),
  );
  const homePublicUl = extractMissouriList(homePublicHtml);
  assert.match(homePublicUl, /<a[^>]+href="\/farmington-mo"[^>]*>Farmington<\/a>/);
  assert.equal(homePublicUl.includes('>Rolla</a>'), false, 'Unmatched city Rolla must remain plain text');

  // LocationPageClient edit mode ON: ZERO <a> tags in Cities We Serve
  clients.__wrapperControl.isEditMode = true;
  clients.__wrapperControl.contentOverride = null;
  const locEditHtml = renderToStaticMarkup(
    React.createElement(clients.LocationPageClient, {
      slug: 'farmington-mo',
      defaults: clients.farmingtonDefaults,
    }),
  );
  const locEditCities = extractCitiesWeServe(locEditHtml);
  assert.equal(locEditCities.includes('<a '), false, `LocationPageClient edit mode must have zero <a> in Cities We Serve: ${locEditCities}`);

  // LocationPageClient edit mode OFF (SSR defaults including Festus): all 5 new towns linked, zero self-link
  clients.__wrapperControl.isEditMode = false;
  const locPublicHtml = renderToStaticMarkup(
    React.createElement(clients.LocationPageClient, {
      slug: 'farmington-mo',
      defaults: clients.farmingtonDefaults,
    }),
  );
  const locPublicCities = extractCitiesWeServe(locPublicHtml);
  for (const href of ['/bonne-terre-mo', '/desloge-mo', '/festus-mo', '/perryville-mo', '/potosi-mo']) {
    assert.ok(locPublicCities.includes(`href="${href}"`), `Expected ${href} in farmington-mo Cities We Serve`);
  }
  assert.equal(locPublicCities.includes('href="/farmington-mo"'), false, 'farmington-mo must not self-link');

  // LocationPageClient edit mode OFF with live 12-city Supabase CMS array (no Festus): all 4 named towns linked
  clients.__wrapperControl.contentOverride = {
    ...clients.farmingtonDefaults,
    serviceAreaCities: [
      'Farmington',
      'Park Hills',
      'Bonne Terre',
      'Desloge',
      'Leadwood',
      'Flat River',
      'Bismarck',
      'Fredericktown',
      'Ironton',
      'Potosi',
      'Ste. Genevieve',
      'Perryville',
    ],
  };
  const locCmsHtml = renderToStaticMarkup(
    React.createElement(clients.LocationPageClient, {
      slug: 'farmington-mo',
      defaults: clients.farmingtonDefaults,
    }),
  );
  const locCmsCities = extractCitiesWeServe(locCmsHtml);
  for (const href of ['/bonne-terre-mo', '/desloge-mo', '/perryville-mo', '/potosi-mo']) {
    assert.ok(locCmsCities.includes(`href="${href}"`), `Expected ${href} in live CMS 12-city Farmington list`);
  }
  assert.equal(locCmsCities.includes('href="/farmington-mo"'), false, 'Live CMS Farmington must not self-link');
});

// ---- 4. lib/seo.ts SITE_URL deduplication check ----

test('lib/seo.ts SITE_URL is canonical www and lib/structuredData.tsx imports it without a local const', async () => {
  const seoBundlePath = path.join(TMP_DIR, 'seo-check.cjs');
  await esbuild.build({
    entryPoints: [path.join(REPO_ROOT, 'lib/seo.ts')],
    outfile: seoBundlePath,
    bundle: true,
    format: 'cjs',
    platform: 'node',
  });
  const seoMod = nodeRequire(seoBundlePath);
  assert.equal(seoMod.SITE_URL, 'https://www.summitbuildings.com');
  const structuredSrc = fs.readFileSync(path.join(REPO_ROOT, 'lib/structuredData.tsx'), 'utf8');
  assert.match(structuredSrc, /import\s*\{[^}]*\bSITE_URL\b[^}]*\}\s*from\s*["']@\/lib\/seo["']/);
  assert.equal(/\bconst\s+SITE_URL\b/.test(structuredSrc), false, 'structuredData.tsx must not declare local const SITE_URL');
});
