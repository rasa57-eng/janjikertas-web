'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_STATE } from './data';
import type { AppState } from './types';

const STORAGE_KEY = 'janjikertas_next_state_v1';

interface ToastMessage {
  id: string;
  text: string;
  tone?: 'default' | 'success' | 'error';
}

interface AppContextValue {
  state: AppState;
  hydrated: boolean;
  updateState: (updater: (prev: AppState) => AppState) => void;
  addAuditLog: (action: string) => void;
  resetDemoState: () => void;
  toast: (text: string, tone?: 'default' | 'success' | 'error') => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AppState>;
        setState((prev) => ({
          ...prev,
          ...parsed,
          invitation: { ...prev.invitation, ...(parsed.invitation ?? {}) },
          media: { ...prev.media, ...(parsed.media ?? {}) },
          sectionVisibility: { ...prev.sectionVisibility, ...(parsed.sectionVisibility ?? {}) },
          livestream: { ...prev.livestream, ...(parsed.livestream ?? {}) },
          privacy: { ...prev.privacy, ...(parsed.privacy ?? {}) },
        }));
      }
    } catch {
      // Ignore storage errors in restricted environments
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  const updateState = useCallback((updater: (prev: AppState) => AppState) => {
    setState((prev) => updater(prev));
  }, []);

  const addAuditLog = useCallback((action: string) => {
    const time = new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());
    setState((prev) => ({
      ...prev,
      auditLogs: [
        { id: `al-${Date.now()}`, action, time: `Baru saja · ${time}` },
        ...prev.auditLogs.slice(0, 19),
      ],
    }));
  }, []);

  const resetDemoState = useCallback(() => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const toast = useCallback((text: string, tone: 'default' | 'success' | 'error' = 'default') => {
    const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  return (
    <AppContext.Provider value={{ state, hydrated, updateState, addAuditLog, resetDemoState, toast }}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm"
      >
        {toasts.map((item) => (
          <div
            key={item.id}
            className={`pointer-events-auto nb-card-sm px-4 py-2.5 text-sm font-semibold text-ink ${
              item.tone === 'success'
                ? 'bg-mint'
                : item.tone === 'error'
                  ? 'bg-tomato text-white'
                  : 'bg-butter'
            }`}
          >
            {item.text}
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useAppState(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppState must be used within AppProvider');
  return ctx;
}
