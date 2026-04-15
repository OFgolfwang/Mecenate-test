import React, { createContext, useContext, type ReactNode } from 'react';
import { RootStore, getRootStore } from './RootStore';

const StoreContext = createContext<RootStore | null>(null);

interface StoreProviderProps {
  children: ReactNode;
}

export function StoreProvider({ children }: StoreProviderProps) {
  const rootStore = getRootStore();
  return <StoreContext.Provider value={rootStore}>{children}</StoreContext.Provider>;
}

export function useRootStore(): RootStore {
  const store = useContext(StoreContext);
  if (store === null) {
    throw new Error('useRootStore must be used within a StoreProvider');
  }
  return store;
}

export function useAuthStore() {
  return useRootStore().auth;
}

export function useFeedUIStore() {
  return useRootStore().feedUI;
}
