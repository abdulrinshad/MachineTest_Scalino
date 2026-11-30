import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Reusable hook for declarative GET API fetching with unmount and stale-response guards.
 * Expects a service method that already validates ResponseCode === 200.
 */
export function useFetch(fetcher, { initialData = null, immediate = true } = {}) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(Boolean(immediate));
  const [error, setError] = useState(null);

  const isMountedRef = useRef(true);
  const latestRequestIdRef = useRef(0);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const execute = useCallback(async () => {
    const requestId = ++latestRequestIdRef.current;
    if (isMountedRef.current) {
      setLoading(true);
      setError(null);
    }

    try {
      const result = await fetcher();
      if (isMountedRef.current && requestId === latestRequestIdRef.current) {
        setData(result);
      }
      return result;
    } catch (err) {
      if (isMountedRef.current && requestId === latestRequestIdRef.current) {
        setError(err?.message || 'Failed to load data.');
      }
      return null;
    } finally {
      if (isMountedRef.current && requestId === latestRequestIdRef.current) {
        setLoading(false);
      }
    }
  }, [fetcher]);

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [immediate, execute]);

  return {
    data,
    loading,
    error,
    refetch: execute,
  };
}
