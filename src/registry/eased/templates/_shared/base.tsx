"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ComponentProps, type ReactNode } from "react";
import { Toaster } from "../../toast/toast";

/**
 * The template's root plumbing. Links: a template's content writes every page link from the
 * site's root ("/pricing", "/#faq", "/?plan=team"), `BaseProvider` says where the template is
 * mounted ("" in your app, the preview's path on eased.dev) and `useHref` puts it in front.
 * Overlays: popups and toasts portal into a layer inside the provider, so they sit inside the
 * template's token scope instead of under <body>, where they would lose its colours and radii.
 */

const Base = createContext("");
/** undefined: no BaseProvider above, portal to <body>. null: the layer is not mounted yet, wait. */
const Layer = createContext<HTMLElement | null | undefined>(undefined);

/**
 * `href` with `base` in front when it names one of the template's pages. Anything else (a full
 * URL, "mailto:", "#faq") passes through, as does every href when `base` is "". The home page
 * is `base` itself, and its section or query ("/#faq", "/?plan=team") joins it with no slash.
 */
export function withBase(base: string, href: string) {
  if (!base || !href.startsWith("/")) return href;
  if (href === "/") return base;
  return /^\/[#?]/.test(href) ? `${base}${href.slice(1)}` : `${base}${href}`;
}

/**
 * Wrap each page in it, inside the element that carries the template's tokens. It gives every
 * link the mount, mounts the page's one toast stack, and renders the portal layer that the toast
 * stack, template-core's select and any overlay given `container={usePortalContainer()}` open in.
 */
export function BaseProvider({
  base,
  notificationsLabel = "Notifications",
  children,
}: {
  base: string;
  /** The toast region's accessible name, in the template's language. Default "Notifications". */
  notificationsLabel?: string;
  children: ReactNode;
}) {
  const [layer, setLayer] = useState<HTMLElement | null>(null);
  const nested = useContext(Layer) !== undefined;
  useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    if (nested) console.warn("template-core: BaseProvider inside another BaseProvider mounts a second toast stack. Keep one per page.");
    else if (document.querySelectorAll('[role="region"][aria-live]').length > 1 && layer?.querySelector('[role="region"][aria-live]')) {
      console.warn("template-core: more than one toast stack on the page. BaseProvider mounts one; call useToast() instead of adding a Toaster.");
    }
  }, [nested, layer]);
  return (
    <Base.Provider value={base}>
      <Layer.Provider value={layer}>
        <Toaster container={layer} label={notificationsLabel}>
          {children}
        </Toaster>
        {/* Fixed over the viewport so the toast stack anchors to it; only the overlays take clicks. */}
        <div ref={setLayer} data-template-portals="" className="pointer-events-none fixed inset-0 z-50 *:pointer-events-auto" />
      </Layer.Provider>
    </Base.Provider>
  );
}

/** Turns a content href into a link for this mount (`withBase`). Stable while the base is. */
export function useHref() {
  const base = useContext(Base);
  return useCallback((href: string) => withBase(base, href), [base]);
}

/**
 * The portal layer, for an overlay's `container` prop (Popover, Dialog, Sheet, DropdownMenu,
 * Combobox, HoverCard, Select…), so it opens inside the template's tokens. Undefined outside a
 * BaseProvider, which those components read as "portal to <body>".
 */
export function usePortalContainer() {
  return useContext(Layer);
}

/**
 * An `<a>` whose href goes through `useHref`, so a server component can link between the
 * template's pages. Every other prop reaches the anchor; style it with `className`.
 */
export function BaseLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  const to = useHref();
  return <a {...props} href={to(href)} />;
}
