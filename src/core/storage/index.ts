/**
 * Typed persistence contract for local-first storage (implemented with expo-sqlite in Phase 5/7).
 */
export interface LocalStore {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
  clearAll(): Promise<void>;
}
