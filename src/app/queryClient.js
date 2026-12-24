import { QueryClient } from "@tanstack/react-query";

function shouldRetry(failureCount, error) {
  const status = error?.status ?? error?.response?.status;
  // Never retry client errors that won't succeed on retry.
  if (status && status >= 400 && status < 500 && status !== 429) {
    return false;
  }
  return failureCount < 1;
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: shouldRetry,
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      staleTime: 1000 * 60 * 2, // 2 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes
    },
    mutations: {
      // Never automatically retry unsafe mutations (POST/PUT/PATCH/DELETE).
      retry: 0,
    },
  },
});
