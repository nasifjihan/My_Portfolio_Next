import type { BeforeListTableServerProps } from "payload";
import FolderFilter from "./FolderFilter";

/** The folders above the media list; picking one filters the list. */
export default async function MediaFolders({ payload }: BeforeListTableServerProps) {
  const [{ docs: folders }, { docs: files }] = await Promise.all([
    payload.find({ collection: "media-folders", depth: 0, pagination: false, sort: "name" }),
    payload.find({ collection: "media", depth: 0, pagination: false, select: { folder: true } }),
  ]);

  return (
    <FolderFilter
      total={files.length}
      folders={folders.map(({ id, name }) => ({
        id,
        name,
        count: files.filter(({ folder }) => folder === id).length,
      }))}
    />
  );
}
