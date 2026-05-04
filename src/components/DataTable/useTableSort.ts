import { useState, useCallback } from 'react';
import { SortDirection } from './useSortedData';
import { KeyPath } from './DataTable';

export function useTableSort<T>(
  defaultKey: KeyPath<T>,
  defaultDir: Exclude<SortDirection, null> = 'asc',
) {
  const [sortConfig, setSortConfig] = useState<{
    key: KeyPath<T>;
    direction: Exclude<SortDirection, null>;
  }>({
    key: defaultKey,
    direction: defaultDir,
  });

  const handleSortChange = useCallback(
    (key: KeyPath<T>, direction: SortDirection) => {
      setSortConfig((current) => {
        // If clicking on a different column, start with ascending sort
        if (current.key !== key) {
          return { key, direction: 'asc' };
        }

        const nextDirection = current.direction === 'asc' ? 'desc' : 'asc';

        return {
          key,
          direction: nextDirection,
        };
      });
    },
    [],
  );

  return { sortConfig, handleSortChange, setSortConfig };
}
