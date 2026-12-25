const STORAGE_KEY = "hodophile-quotation";

/**
 * Keeps the quotation in this browser tab instead of the page address, so customer
 * details never reach links, browser history, server logs or analytics.
 */
export function saveQuotationSession(value: unknown) {
  window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(value));
}

export function loadQuotationSession<T>(): T | null {
  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as T) : null;
  } catch {
    return null;
  }
}
