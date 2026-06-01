export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Node.js 22+ exposes localStorage as a global when --localstorage-file is passed,
    // but without a valid path its methods are broken. Patch it with an in-memory store
    // so server-side code that probes for localStorage doesn't throw.
    if (typeof localStorage !== 'undefined' && typeof localStorage.getItem !== 'function') {
      const _store = new Map<string, string>();
      Object.defineProperty(global, 'localStorage', {
        value: {
          getItem: (key: string) => _store.get(key) ?? null,
          setItem: (key: string, value: string) => { _store.set(key, String(value)); },
          removeItem: (key: string) => { _store.delete(key); },
          clear: () => { _store.clear(); },
          get length() { return _store.size; },
          key: (index: number) => Array.from(_store.keys())[index] ?? null,
        } as Storage,
        writable: true,
        configurable: true,
      });
    }
  }
}