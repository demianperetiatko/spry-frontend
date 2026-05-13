import { useCallback } from 'react';
import common from '../../content/common.json';
import analytics from '../../content/analytics.json';
import settings from '../../content/settings.json';
import home from '../../content/home.json';
import { NestedKeys } from '../types/nestedKeys';

const translations = {
  common,
  analytics,
  settings,
  home,
};

export type TranslationKey = NestedKeys<typeof translations>;

export const useContent = () => {
  const getContent = useCallback(
    (
      key: TranslationKey,
      variables?: Record<string, string | number>,
      fallback?: string,
    ): string => {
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

      let translated = String(result);

      if (variables) {
        Object.entries(variables).forEach(([varKey, varValue]) => {
          translated = translated.replace(
            new RegExp(`{{${varKey}}}`, 'g'),
            String(varValue),
          );
        });
      }

      return translated;
    },
    [],
  );

  return { getContent };
};
