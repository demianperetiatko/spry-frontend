import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

export const SETTINGS_KEYS = {
  TEAM_DATE_RANGE: 'team_analytics_date_range',
  TEAM_TIME_COST_PERIOD: 'team_analytics_time_cost_period',
  TEAM_START_DATE: 'team_analytics_start_date',
  TEAM_END_DATE: 'team_analytics_end_date',
  PERSONAL_DATE_RANGE: 'personal_analytics_date_range',
  PERSONAL_TIME_COST_PERIOD: 'personal_analytics_time_cost_period',
  PERSONAL_START_DATE: 'personal_analytics_start_date',
  PERSONAL_END_DATE: 'personal_analytics_end_date',
  SIDEBAR_EXPANDED: 'sidebar_expanded',
  INSIGHTS_OPEN: 'insights_open',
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
