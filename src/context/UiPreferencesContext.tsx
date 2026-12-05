import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

interface UiPreferencesValue {
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
}

const UiPreferencesContext = createContext<UiPreferencesValue>({
  reducedMotion: false,
  toggleReducedMotion: () => {},
});

/**
 * Pure client-side UI accessibility preference provider (reduced-motion toggle).
 * Contains zero authentication, API calls, or backend state.
 */
export function UiPreferencesProvider({ children }: { children: ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reducedMotion);
  }, [reducedMotion]);

  const toggleReducedMotion = () => setReducedMotion((prev) => !prev);

  return (
    <UiPreferencesContext.Provider value={{ reducedMotion, toggleReducedMotion }}>
      {children}
    </UiPreferencesContext.Provider>
  );
}

export function useUiPreferences() {
  return useContext(UiPreferencesContext);
}
