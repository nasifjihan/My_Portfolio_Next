"use client";

import { useRowLabel } from "@payloadcms/ui";
import { createElement, useEffect, useRef } from "react";
import { FaImage } from "react-icons/fa6";
import { resolveSkillIcon } from "@/lib/skill-icons";

/** Payload closes a new row by itself once the server has seen it; this opens it again. */
function useNewRowStaysOpen(name: string | undefined) {
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const row = label.current?.closest(".collapsible");
    const isNew = !name || row?.contains(document.activeElement);
    if (isNew && row?.classList.contains("collapsible--collapsed")) {
      row.querySelector<HTMLElement>(".collapsible__toggle")?.click();
    }
  }, [name]);

  return label;
}

export function GroupLabel() {
  const { data } = useRowLabel<{ title?: string }>();
  return <span ref={useNewRowStaysOpen(data.title)}>{data.title || "New group"}</span>;
}

/** Shows a closed row the way it looks on the website. */
export function SkillLabel() {
  const { data } = useRowLabel<{ name?: string; icon?: string | null; image?: unknown }>();
  const label = useNewRowStaysOpen(data.name);
  const icon = data.image ? FaImage : resolveSkillIcon(data.name ?? "", data.icon);

  return (
    <span ref={label} className="skill-label">
      {createElement(icon, { "aria-hidden": true })} {data.name || "New skill"}
    </span>
  );
}
