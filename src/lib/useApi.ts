import { useCallback, useEffect, useState, type DependencyList } from 'react';

interface ApiState<T> {
  data: T | null;
  error: Error | null;
  isLoading: boolean;
}

/**
 * Loads data when the component appears and again whenever `deps` change.
 * `reload` fetches again but keeps the current data on screen until the new data arrives.
 */
export function useApi<T>(load: () => Promise<T>, deps: DependencyList) {
  const [state, setState] = useState<ApiState<T>>({ data: null, error: null, isLoading: true });

  const reload = useCallback(async () => {
    setState((current) => ({ ...current, isLoading: true }));
    try {
      const data = await load();
      setState({ data, error: null, isLoading: false });
    } catch (error) {
      setState({ data: null, error: error as Error, isLoading: false });
    }
  }, deps);

  useEffect(() => {
    setState({ data: null, error: null, isLoading: true });
    void reload();
  }, [reload]);

  return { ...state, reload };
}
