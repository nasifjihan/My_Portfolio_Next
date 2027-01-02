"use client";

import { useListQuery } from "@payloadcms/ui";
import Link from "next/link";
import { useEffect } from "react";
import { folderInQuery } from "@/lib/folder-in-query";

const FORMS = "/admin/collections/media-folders";

type Folder = { id: number; name: string; count: number };

export default function FolderFilter({ folders, total }: { folders: Folder[]; total: number }) {
  // Payload keeps the filter itself, so a plain link to the unfiltered list would not clear it.
  const { handleWhereChange, query } = useListQuery();
  const openId = folderInQuery(JSON.stringify(query.where ?? {}));
  const open = folders.find(({ id }) => id === openId);

  // The open folder was deleted.
  useEffect(() => {
    if (openId && !open) void handleWhereChange?.({ or: [] });
  }, [handleWhereChange, open, openId]);

  return (
    <nav className="media-folders" aria-label="Folders">
      <button
        type="button"
        aria-current={open ? undefined : "page"}
        onClick={() => void handleWhereChange?.({ or: [] })}
      >
        All files <span>{total}</span>
      </button>
      {folders.map(({ id, name, count }) => (
        <button
          key={id}
          type="button"
          aria-current={id === open?.id ? "page" : undefined}
          onClick={() => void handleWhereChange?.({ folder: { equals: id } })}
        >
          {name} <span>{count}</span>
        </button>
      ))}
      <Link className="media-folders__action" href={`${FORMS}/create`} prefetch={false}>
        New folder
      </Link>
      {open && (
        <Link className="media-folders__action" href={`${FORMS}/${open.id}`} prefetch={false}>
          Rename {open.name}
        </Link>
      )}
    </nav>
  );
}
