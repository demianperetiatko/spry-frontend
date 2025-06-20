import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

export const SETTINGS_KEYS = {
  DATE_RANGE: 'analytics_date_range',
  TIME_COST_PERIOD: 'analytics_time_cost_period',
} as const;

function useSettings<T>(
  key: keyof typeof SETTINGS_KEYS,
  defaultValue: T,
): [T, (newValue: T) => void, () => void] {
  const queryClient = useQueryClient();
  const [value, setValue] = useState<T>(() => {
    const savedValue = sessionStorage.getItem(SETTINGS_KEYS[key]);
    return savedValue != null ? JSON.parse(savedValue) : defaultValue;
  });

  useEffect(() => {
    queryClient.setQueryData([SETTINGS_KEYS[key]], value);
  }, [key, queryClient, value]);

  const updateValue = (newValue: T) => {
    setValue(newValue);
    sessionStorage.setItem(SETTINGS_KEYS[key], JSON.stringify(newValue));
    queryClient.setQueryData([SETTINGS_KEYS[key]], newValue);
  };

  const removeValue = () => {
    setValue(defaultValue);
    sessionStorage.removeItem(SETTINGS_KEYS[key]);
    queryClient.setQueryData([SETTINGS_KEYS[key]], defaultValue);
  };

  return [value, updateValue, removeValue];
}

export default useSettings;
