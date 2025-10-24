import { useEffect, useState } from 'react';

export const useDebounce = (value: string | undefined, timeout = 1000) => {
  const [debounceValue, setDebounceValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebounceValue(value);
    }, timeout);

    return () => clearTimeout(handler);
  }, [timeout, value]);

  return {
    debounceValue,
  };
};
