import React, { createContext, useContext, useState, useEffect, useRef, useMemo, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  ReadingSettings,
  ReadingTypography,
  READING_DEFAULTS,
  deriveReadingTokens,
} from '@/constants/Typography';

const STORAGE_KEY = '@reading_settings';

interface TypographyContextValue {
  settings: ReadingSettings;
  tokens: ReadingTypography;
  setTitleFontSize: (size: number) => void;
  setBodyFontSize: (size: number) => void;
  setLineHeightMultiplier: (multiplier: number) => void;
  resetDefaults: () => void;
}

const TypographyContext = createContext<TypographyContextValue | null>(null);

export function TypographyProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<ReadingSettings>(READING_DEFAULTS);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      if (raw) {
        try {
          const parsed = JSON.parse(raw) as Partial<ReadingSettings>;
          setSettings((prev) => ({ ...prev, ...parsed }));
        } catch {}
      }
    });
  }, []);

  const persist = useCallback((next: ReadingSettings) => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }, 300);
  }, []);

  const update = useCallback(
    (patch: Partial<ReadingSettings>) => {
      setSettings((prev) => {
        const next = { ...prev, ...patch };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const setTitleFontSize = useCallback((size: number) => update({ titleFontSize: size }), [update]);
  const setBodyFontSize = useCallback((size: number) => update({ bodyFontSize: size }), [update]);
  const setLineHeightMultiplier = useCallback(
    (multiplier: number) => update({ lineHeightMultiplier: Math.round(multiplier * 10) / 10 }),
    [update]
  );
  const resetDefaults = useCallback(() => {
    setSettings(READING_DEFAULTS);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(READING_DEFAULTS));
  }, []);

  const tokens = useMemo(() => deriveReadingTokens(settings), [settings]);

  const value = useMemo<TypographyContextValue>(
    () => ({
      settings,
      tokens,
      setTitleFontSize,
      setBodyFontSize,
      setLineHeightMultiplier,
      resetDefaults,
    }),
    [settings, tokens, setTitleFontSize, setBodyFontSize, setLineHeightMultiplier, resetDefaults]
  );

  return <TypographyContext.Provider value={value}>{children}</TypographyContext.Provider>;
}

export function useReadingTypography(): ReadingTypography {
  const ctx = useContext(TypographyContext);
  if (!ctx) return deriveReadingTokens(READING_DEFAULTS);
  return ctx.tokens;
}

export function useTypographySettings() {
  const ctx = useContext(TypographyContext);
  if (!ctx) {
    return {
      settings: READING_DEFAULTS,
      tokens: deriveReadingTokens(READING_DEFAULTS),
      setTitleFontSize: () => {},
      setBodyFontSize: () => {},
      setLineHeightMultiplier: () => {},
      resetDefaults: () => {},
    };
  }
  return ctx;
}
