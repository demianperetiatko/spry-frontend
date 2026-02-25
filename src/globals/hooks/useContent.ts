import { useCallback } from 'react';
import common from '../../content/common.json';
import analytics from '../../content/analytics.json';
import { NestedKeys } from '../types/nestedKeys';

const translations = {
  common,
  analytics,
};

export type TranslationKey = NestedKeys<typeof translations>;

export const useContent = () => {
  const getContent = useCallback(
    (key: TranslationKey, fallback?: string): string => {
      const keys = key.split('.');

      const result = keys.reduce((acc: any, currentKey: string) => {
        return acc && acc[currentKey] !== undefined
          ? acc[currentKey]
          : undefined;
      }, translations) as unknown;

      if (typeof result !== 'string' && typeof result !== 'number') {
        console.warn(`Translation key not found or is an object: ${key}`);
        return fallback || key;
      }

      return String(result);
    },
    [],
  );

  return { getContent };
};
