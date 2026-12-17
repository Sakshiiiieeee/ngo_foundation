import { useContext } from 'react';
import { StoreContext } from './context';

export function useDemoStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error('useDemoStore must be used inside DemoStoreProvider');
  return value;
}
