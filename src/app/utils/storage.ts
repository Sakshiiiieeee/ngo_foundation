import type { DemoStore } from '../models';
import { createSeedStore } from '../data/seed';

export const DEMO_STORAGE_KEY = 'abhidnya-foundation-demo:v1';

export interface StoreLoadResult { store: DemoStore; error: string }

function isStore(value: unknown): value is DemoStore {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<DemoStore>;
  return item.version === 1 && Array.isArray(item.institutions) && Array.isArray(item.events)
    && Array.isArray(item.registrations) && Array.isArray(item.programmes)
    && Array.isArray(item.enquiries) && Array.isArray(item.albums) && Array.isArray(item.videos)
    && Array.isArray(item.users) && Array.isArray(item.activity) && !!item.content;
}

export function loadDemoStore(): StoreLoadResult {
  const seed = createSeedStore();
  try {
    const saved = localStorage.getItem(DEMO_STORAGE_KEY);
    if (saved) {
      const parsed: unknown = JSON.parse(saved);
      if (isStore(parsed)) { const fresh = createSeedStore(); return { store: { ...fresh, ...parsed, institutions: fresh.institutions.map((base) => { const current = parsed.institutions.find((item) => item.id === base.id); return current ? { ...base, ...current, socialLinks: { ...base.socialLinks, ...current.socialLinks } } : base; }), content: { ...fresh.content, ...parsed.content } }, error: '' }; }
      return { store: seed, error: 'Saved demo data could not be read. Changes are not being overwritten; use Reset Demo Data to restore a clean sample workspace.' };
    }
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(seed));
    return { store: seed, error: '' };
  } catch {
    return { store: seed, error: 'Browser storage is unavailable. Changes will not persist after refresh.' };
  }
}

export function persistDemoStore(store: DemoStore): void {
  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(store));
}

export function makeReference(prefix: string): string {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}
