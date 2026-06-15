import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  TypographySettings,
  TypographyStyles,
  DEFAULT_TYPOGRAPHY,
  resolveTypography,
} from '@/constants/Typography';

// ---------------------------------------------------------------------------
// Storage key
// ---------------------------------------------------------------------------

const STORAGE_KEY = '@typography_settings';

// ---------------------------------------------------------------------------
// Context value shape
// ---------------------------------------------------------------------------

interface TypographyContextValue {
  /** Current user settings */
  settings: TypographySettings;
  /** Resolved semantic styles (derived from settings) */
  styles: TypographyStyles;
  /** Partially update settings (merges with current). Persists automatically. */
  updateSettings: (partial: Partial<TypographySettings>) => void;
  /** Reset all settings to defaults. Persists automatically. */
  resetSettings: () => void;
}

const TypographyContext = createContext<TypographyContextValue | undefined>(undefined);

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export function TypographyProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<TypographySettings>(DEFAULT_TYPOGRAPHY);
  const [loaded, setLoaded] = useState(false);

  // Read persisted settings on mount
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) {
          try {
            const parsed = JSON.parse(raw) as Partial<TypographySettings>;
            setSettings((prev) => ({ ...prev, ...parsed }));
          } catch {
            // Ignore malformed data — fall back to defaults
          }
        }
      })
      .finally(() => setLoaded(true));
  }, []);

  // Persist helper
  const persist = useCallback((next: TypographySettings) => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {
      // Silently ignore storage errors
    });
  }, []);

  const updateSettings = useCallback(
    (partial: Partial<TypographySettings>) => {
      setSettings((prev) => {
        const next = { ...prev, ...partial };
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_TYPOGRAPHY);
    persist(DEFAULT_TYPOGRAPHY);
  }, [persist]);

  const resolvedStyles = useMemo(() => resolveTypography(settings), [settings]);

  const value = useMemo<TypographyContextValue>(
    () => ({
      settings,
      styles: resolvedStyles,
      updateSettings,
      resetSettings,
    }),
    [settings, resolvedStyles, updateSettings, resetSettings],
  );

  // While loading from storage, render children with default settings
  // so there is no flash of unstyled content.
  if (!loaded) {
    return (
      <TypographyContext.Provider
        value={{
          settings: DEFAULT_TYPOGRAPHY,
          styles: resolveTypography(DEFAULT_TYPOGRAPHY),
          updateSettings: () => {},
          resetSettings: () => {},
        }}
      >
        {children}
      </TypographyContext.Provider>
    );
  }

  return <TypographyContext.Provider value={value}>{children}</TypographyContext.Provider>;
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

/**
 * Returns resolved typography styles and settings management functions.
 * Must be used inside a `<TypographyProvider>`.
 */
export function useTypography(): TypographyContextValue {
  const ctx = useContext(TypographyContext);
  if (!ctx) {
    throw new Error('useTypography must be used within a <TypographyProvider>');
  }
  return ctx;
}
