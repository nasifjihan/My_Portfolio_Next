/** The media folder a list or its address is filtered by, from a `where[folder][equals]` query. */
export function folderInQuery(query: string): number | undefined {
  const id = /folder\W+equals\W+(\d+)/.exec(query)?.[1];
  return id ? Number(id) : undefined;
}
