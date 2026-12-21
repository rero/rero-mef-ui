// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later

// Browser APIs missing in jsdom, used by Optimus UI components (e.g. Menubar breakpoint).
if (!window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string): MediaQueryList =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => undefined,
        removeListener: () => undefined,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        dispatchEvent: () => false,
      }) as MediaQueryList,
  });
}

// Used by the Optimus UI Tabs (tab list navigators).
if (!window.ResizeObserver) {
  window.ResizeObserver = class {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
  };
}

// Since Node.js 25, the global localStorage is the one of Node.js: it hides the one
// of jsdom and is undefined without --localstorage-file.
if (!window.localStorage) {
  const items = new Map<string, string>();
  Object.defineProperty(window, 'localStorage', {
    configurable: true,
    value: {
      get length(): number {
        return items.size;
      },
      key: (index: number): string | null => [...items.keys()][index] ?? null,
      getItem: (key: string): string | null => items.get(key) ?? null,
      setItem: (key: string, value: string): void => void items.set(key, String(value)),
      removeItem: (key: string): void => void items.delete(key),
      clear: (): void => items.clear(),
    } as Storage,
  });
}
