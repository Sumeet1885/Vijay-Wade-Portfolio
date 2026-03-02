const requestCache = new Map<string, Promise<unknown>>();

export const fetchCached = <T>(key: string, fetcher: () => Promise<T>): Promise<T> => {
  const cached = requestCache.get(key) as Promise<T> | undefined;
  if (cached) {
    return cached;
  }

  const request = fetcher();
  requestCache.set(key, request);
  return request;
};
