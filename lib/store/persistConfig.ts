const STORAGE_PREFIX = "matr1x-overload";

export function storageKey(name: string): string {
  return `${STORAGE_PREFIX}:${name}`;
}
