"use client";

import { useDocumentDrawer, useRouteCache } from "@payloadcms/ui";
import type { CollectionSlug } from "payload";
import { useEffect, useState, type ReactNode } from "react";

/** Forms that open over the current page. `custom.css` shows the media ones as a small modal. */
const FORM_LINK =
  /^\/admin\/collections\/(projects|resume|certifications|references|media|media-folders)\/(create|\d+)$/;

type Form = { collectionSlug: CollectionSlug; id?: number };

function FormDrawer({ collectionSlug, id }: Form) {
  const [DocumentDrawer, , { closeDrawer, openDrawer }] = useDocumentDrawer({ collectionSlug, id });
  const { clearRouteCache } = useRouteCache();

  useEffect(() => openDrawer(), [openDrawer]);

  return (
    <DocumentDrawer
      onDelete={clearRouteCache}
      onDuplicate={clearRouteCache}
      onSave={() => {
        clearRouteCache();
        closeDrawer();
      }}
      redirectAfterCreate={false}
    />
  );
}

/**
 * Payload opens "Create New" and every row of a list on a page of its own. This
 * opens them in a drawer instead, so saving leads straight back to the list.
 */
export default function FormDrawers({ children }: { children?: ReactNode }) {
  const [form, setForm] = useState<Form & { key: number }>();

  useEffect(() => {
    const open = (event: MouseEvent) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const link = event.target instanceof Element && event.target.closest("a");
      // Links inside an open form, and a form page's link to itself, keep working as links.
      if (!link || link.closest("dialog") || link.pathname === location.pathname) return;
      const [, slug, id] = FORM_LINK.exec(link.pathname) ?? [];
      if (!slug) return;

      event.preventDefault();
      event.stopPropagation();
      setForm({
        collectionSlug: slug as CollectionSlug,
        id: id === "create" ? undefined : Number(id),
        key: event.timeStamp,
      });
    };

    // Only the cross of a form asks before unsaved changes are lost, so Esc and a click
    // beside the form go through it.
    const close = (event: MouseEvent | KeyboardEvent) => {
      const beside = event.target instanceof Element && event.target.matches(".drawer__close");
      if (!beside && !("key" in event && event.key === "Escape")) return;
      const cross = [...document.querySelectorAll("dialog[open]")]
        .at(-1)
        ?.querySelector<HTMLElement>(".doc-drawer__header-close");
      if (!cross) return;

      event.preventDefault();
      event.stopPropagation();
      cross.click();
    };

    // Capture on window runs before the page's own handlers.
    window.addEventListener("click", open, true);
    window.addEventListener("click", close, true);
    window.addEventListener("keydown", close, true);
    return () => {
      window.removeEventListener("click", open, true);
      window.removeEventListener("click", close, true);
      window.removeEventListener("keydown", close, true);
    };
  }, []);

  return (
    <>
      {children}
      {form && <FormDrawer key={form.key} collectionSlug={form.collectionSlug} id={form.id} />}
    </>
  );
}
