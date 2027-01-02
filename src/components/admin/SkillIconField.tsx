"use client";

import { FieldLabel, useField, useFormFields } from "@payloadcms/ui";
import type { TextFieldClientProps } from "payload";
import { createElement, useId, useState } from "react";
import type { IconType } from "react-icons";
import { resolveSkillIcon, SKILL_ICON_KEYS } from "@/lib/skill-icons";

type PickerProps = { value?: string | null; onPick: (icon: string | null) => void };

function IconPicker({ value, onPick }: PickerProps) {
  const [search, setSearch] = useState("");
  const searchId = useId();

  const wanted = search.toLowerCase().replace(/[^a-z0-9]/g, "");
  const icons = new Map<IconType, string>();
  for (const key of SKILL_ICON_KEYS) {
    const Icon = resolveSkillIcon(key);
    if (key.includes(wanted) && !icons.has(Icon)) icons.set(Icon, key);
  }

  return (
    <div className="skill-icon__picker">
      <label htmlFor={searchId}>Find an icon</label>
      <input
        id={searchId}
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        // Enter would save the whole form.
        onKeyDown={(event) => event.key === "Enter" && event.preventDefault()}
      />
      <div className="skill-icon__grid">
        <button type="button" aria-pressed={!value} onClick={() => onPick(null)}>
          Automatic
        </button>
        {[...icons].map(([Icon, key]) => (
          <button key={key} type="button" aria-pressed={value === key} onClick={() => onPick(key)}>
            <Icon aria-hidden /> {key}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Picks one of the built-in icons, or leaves the choice to the skill's name. */
export default function SkillIconField({ path }: TextFieldClientProps) {
  const { setValue, value } = useField<string | null>({ path });
  const name = useFormFields(([fields]) => fields[path.replace(/icon$/, "name")]?.value);
  const [open, setOpen] = useState(false);

  return (
    <div className="field-type skill-icon">
      <FieldLabel label="Icon" path={path} />
      <details open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
        <summary>
          {createElement(resolveSkillIcon(String(name ?? ""), value), { "aria-hidden": true })}
          {value || "Automatic, from the name"}
        </summary>
        {open && (
          <IconPicker
            value={value}
            onPick={(icon) => {
              setValue(icon);
              setOpen(false);
            }}
          />
        )}
      </details>
    </div>
  );
}
