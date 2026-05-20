/** Demo / offline mode: no API required. Set VITE_USE_MOCK=false to force real API when URL is set. */
export function useMockBackend(): boolean {
  if (import.meta.env.VITE_USE_MOCK === "true") {
    return true;
  }
  if (import.meta.env.VITE_USE_MOCK === "false") {
    return false;
  }
  const url = (
    import.meta.env.VITE_API_URL as string | undefined
  )?.trim();
  return !url;
}
