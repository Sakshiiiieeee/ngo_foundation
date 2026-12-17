import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import type { DemoStore } from '../models';
import { DEMO_STORAGE_KEY, loadDemoStore, makeReference, persistDemoStore } from '../utils/storage';
import { createSeedStore } from '../data/seed';
import { StoreContext } from './context';

export function DemoStoreProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(loadDemoStore);
  const [store, setStore] = useState(initial.store);
  const [storageError, setStorageError] = useState(initial.error);
  const currentRef = useRef(store);
  useEffect(() => { currentRef.current = store; }, [store]);

  const updateStore = useCallback((update: (current: DemoStore) => DemoStore) => {
    const next = update(currentRef.current);
    try {
      persistDemoStore(next);
      currentRef.current = next;
      setStore(next);
      setStorageError('');
      return true;
    } catch {
      setStorageError('Your browser could not save this change. Check available storage and try again.');
      return false;
    }
  }, []);

  const resetStore = useCallback(() => {
    const fresh = createSeedStore();
    try {
      persistDemoStore(fresh);
      currentRef.current = fresh;
      setStore(fresh);
      setStorageError('');
      return true;
    } catch {
      setStorageError('Browser storage is unavailable. Demo data was not reset.');
      return false;
    }
  }, []);

  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key !== DEMO_STORAGE_KEY || !event.newValue) return;
      try {
        const parsed: unknown = JSON.parse(event.newValue);
        if (parsed && typeof parsed === 'object' && 'version' in parsed && parsed.version === 1) {
          currentRef.current = parsed as DemoStore;
          setStore(parsed as DemoStore);
        }
      } catch { setStorageError('Updated data from another tab could not be read.'); }
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  return <StoreContext.Provider value={{ store, storageError, updateStore, resetStore, makeReference }}>{children}</StoreContext.Provider>;
}
