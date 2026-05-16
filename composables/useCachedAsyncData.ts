import type { AsyncData, AsyncDataOptions } from '#app'

// useAsyncData that returns the SSR payload instantly on client navigation
// instead of refetching every time the page mounts. Keeps the public site
// snappy on routes like / that fan out into many parallel API calls.
export function useCachedAsyncData<T>(
  key: string,
  handler: () => Promise<T>,
  options: AsyncDataOptions<T> = {},
): AsyncData<T | null, Error> {
  return useAsyncData<T>(key, handler, {
    ...options,
    getCachedData(k, nuxtApp) {
      return (nuxtApp.payload.data[k] ?? nuxtApp.static.data[k]) as T | undefined
    },
  }) as AsyncData<T | null, Error>
}
