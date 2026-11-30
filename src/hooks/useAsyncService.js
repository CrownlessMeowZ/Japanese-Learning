import { useState, useEffect, useCallback, useRef } from 'react';

const resolveInitialValue = (initialData) =>
  typeof initialData === 'function' ? initialData() : initialData;

/**
 * Hook tiêu chuẩn đọc dữ liệu bất đồng bộ từ src/services/
 * Hỗ trợ initialData (0ms không chớp loading với local cache) và an toàn trước race-condition/unmount.
 */
export const useAsyncService = (asyncLoader, deps = [], initialData = null) => {
  const [data, setData] = useState(() => resolveInitialValue(initialData));
  const [loading, setLoading] = useState(() => resolveInitialValue(initialData) === null);
  const [error, setError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);
  const loaderRef = useRef(asyncLoader);

  useEffect(() => {
    loaderRef.current = asyncLoader;
  }, [asyncLoader]);

  const reload = useCallback(() => {
    setReloadTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const loader = loaderRef.current;

    if (typeof loader !== 'function') {
      setLoading(false);
      return undefined;
    }

    (async () => {
      try {
        setError(null);
        const result = await loader();
        if (!cancelled) {
          setData(result);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err);
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadTick]);

  return { data, loading, error, reload };
};
