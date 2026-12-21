import type { ContentItem } from "./contents";

const EDITS_KEY = "dashboard-mock-content-edits-v1";
const SOURCES_KEY = "dashboard-mock-content-sources-v1";
const DELETED_KEY = "dashboard-mock-content-deleted-v1";

type ContentRecord = Record<string, Partial<ContentItem>>;

const readRecord = (key: string): ContentRecord => {
  if (typeof window === "undefined") return {};

  try {
    return JSON.parse(localStorage.getItem(key) ?? "{}") as ContentRecord;
  } catch {
    return {};
  }
};

const writeRecord = (key: string, value: ContentRecord) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
};

export const saveMockContentSource = (item: ContentItem) => {
  const sources = readRecord(SOURCES_KEY);
  sources[item.id] = item;
  writeRecord(SOURCES_KEY, sources);
};

export const getMockContentSource = (id: string) =>
  readRecord(SOURCES_KEY)[id] as ContentItem | undefined;

export const saveMockContentEdit = (
  id: string,
  changes: Partial<ContentItem>,
) => {
  const edits = readRecord(EDITS_KEY);
  edits[id] = { ...(edits[id] ?? {}), ...changes };
  writeRecord(EDITS_KEY, edits);
};

export const getMockContentEdits = () => readRecord(EDITS_KEY);

export const markMockContentDeleted = (id: string) => {
  if (typeof window === "undefined") return;

  const deleted = new Set<string>(
    JSON.parse(localStorage.getItem(DELETED_KEY) ?? "[]") as string[],
  );
  deleted.add(id);
  localStorage.setItem(DELETED_KEY, JSON.stringify([...deleted]));
};

export const getMockDeletedContentIds = () => {
  if (typeof window === "undefined") return new Set<string>();

  try {
    return new Set<string>(
      JSON.parse(localStorage.getItem(DELETED_KEY) ?? "[]") as string[],
    );
  } catch {
    return new Set<string>();
  }
};

export const applyMockContentState = <T extends ContentItem>(items: T[]): T[] => {
  const edits = getMockContentEdits();
  const deleted = getMockDeletedContentIds();

  return items
    .filter((item) => !deleted.has(item.id))
    .map((item) => ({ ...item, ...(edits[item.id] ?? {}) }) as T);
};
