import { useCallback, useEffect, useState } from 'react';

const MODE_STORAGE_KEY = 'vishal_portfolio_mode';

export function useMode(initialMode = null) {
  const [savedMode, setSavedMode] = useState(() => {
    if (initialMode) return initialMode;
    try {
      return localStorage.getItem(MODE_STORAGE_KEY) || null;
    } catch {
      return null;
    }
  });

  const persistMode = useCallback((mode) => {
    setSavedMode(mode);
    try {
      if (mode) {
        localStorage.setItem(MODE_STORAGE_KEY, mode);
      } else {
        localStorage.removeItem(MODE_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (initialMode) {
      persistMode(initialMode);
    }
  }, [initialMode, persistMode]);

  return { savedMode, persistMode };
}
