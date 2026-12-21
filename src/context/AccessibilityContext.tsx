import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { usePersistentState } from '../lib/hooks';

export type OvzTheme = 'white' | 'black' | 'blue';
export type OvzImages = 'color' | 'bw' | 'hide';
export type OvzFont = 'sans' | 'serif';
export type OvzLetter = 'normal' | 'wide';
export type OvzLh = 'normal' | 'large';

export const OVZ_FONT_STEPS = [0.9, 1, 1.15, 1.3, 1.5, 1.75];
export const OVZ_DEFAULT_FONT_INDEX = 1;

export interface OvzSettings {
  enabled: boolean;
  theme: OvzTheme;
  fontIndex: number;
  images: OvzImages;
  font: OvzFont;
  letter: OvzLetter;
  lh: OvzLh;
}

export const OVZ_DEFAULTS: OvzSettings = {
  enabled: false,
  theme: 'white',
  fontIndex: OVZ_DEFAULT_FONT_INDEX,
  images: 'color',
  font: 'sans',
  letter: 'normal',
  lh: 'normal',
};

interface AccessibilityContextValue {
  settings: OvzSettings;
  panelOpen: boolean;
  enable: () => void;
  disable: () => void;
  reset: () => void;
  update: (patch: Partial<OvzSettings>) => void;
  openPanel: () => void;
  closePanel: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = usePersistentState<OvzSettings>('k-circus:ovz', OVZ_DEFAULTS);
  const [panelOpen, setPanelOpen] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (settings.enabled) {
      html.setAttribute('data-ovz', settings.theme);
      html.setAttribute('data-ovz-images', settings.images);
      html.setAttribute('data-ovz-font', settings.font);
      html.setAttribute('data-ovz-letter', settings.letter);
      html.setAttribute('data-ovz-lh', settings.lh);
      const scale = OVZ_FONT_STEPS[settings.fontIndex] ?? 1;
      html.style.setProperty('--ovz-scale', String(scale));
    } else {
      for (const attr of ['data-ovz', 'data-ovz-images', 'data-ovz-font', 'data-ovz-letter', 'data-ovz-lh']) {
        html.removeAttribute(attr);
      }
      html.style.removeProperty('--ovz-scale');
    }
  }, [settings]);

  const enable = useCallback(() => {
    setSettings((prev) => ({ ...prev, enabled: true }));
    setPanelOpen(true);
  }, [setSettings]);

  const disable = useCallback(() => {
    setSettings((prev) => ({ ...prev, enabled: false }));
    setPanelOpen(false);
  }, [setSettings]);

  const reset = useCallback(() => {
    setSettings({ ...OVZ_DEFAULTS, enabled: true });
  }, [setSettings]);

  const update = useCallback(
    (patch: Partial<OvzSettings>) => {
      setSettings((prev) => ({ ...prev, ...patch }));
    },
    [setSettings],
  );

  const value = useMemo<AccessibilityContextValue>(
    () => ({
      settings,
      panelOpen,
      enable,
      disable,
      reset,
      update,
      openPanel: () => setPanelOpen(true),
      closePanel: () => setPanelOpen(false),
    }),
    [settings, panelOpen, enable, disable, reset, update],
  );

  return <AccessibilityContext.Provider value={value}>{children}</AccessibilityContext.Provider>;
}

export function useAccessibility(): AccessibilityContextValue {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error('useAccessibility must be used within AccessibilityProvider');
  return ctx;
}
