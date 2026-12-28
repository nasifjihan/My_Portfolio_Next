"use client";

import { toast } from "@payloadcms/ui";
import { useEffect, type ReactNode } from "react";

function pickedFiles(event: Event): FileList | null | undefined {
  if (event instanceof DragEvent) return event.dataTransfer?.files;
  if (event instanceof ClipboardEvent) return event.clipboardData?.files;
  return event.target instanceof HTMLInputElement ? event.target.files : null;
}

/**
 * Stops files over the limit as soon as they are picked, dropped or pasted. The
 * server enforces the same limit, but it cuts the connection mid-upload, so the
 * browser never gets to show its message.
 */
export default function UploadGuard({ children, maxMB }: { children?: ReactNode; maxMB: number }) {
  useEffect(() => {
    const check = (event: Event) => {
      const tooBig = Array.from(pickedFiles(event) ?? []).filter(
        (file) => file.size > maxMB * 1024 * 1024,
      );
      if (tooBig.length === 0) return;

      event.preventDefault();
      event.stopPropagation();
      if (event.target instanceof HTMLInputElement) event.target.value = "";
      for (const file of tooBig) {
        const size = (file.size / 1024 / 1024).toFixed(1);
        toast.error(`${file.name} is ${size} MB. The limit is ${maxMB} MB per file.`);
      }
    };

    // Capture on window runs before Payload's own handlers.
    const events = ["change", "drop", "paste"];
    events.forEach((name) => window.addEventListener(name, check, true));
    return () => events.forEach((name) => window.removeEventListener(name, check, true));
  }, [maxMB]);

  return children;
}
