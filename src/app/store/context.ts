import { createContext } from 'react';
import type { DemoStore } from '../models';
import type { makeReference } from '../utils/storage';

export interface DemoStoreValue {
  store: DemoStore;
  storageError: string;
  updateStore: (update: (current: DemoStore) => DemoStore) => boolean;
  resetStore: () => boolean;
  makeReference: typeof makeReference;
}

export const StoreContext = createContext<DemoStoreValue | null>(null);
