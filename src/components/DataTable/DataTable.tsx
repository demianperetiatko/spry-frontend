import React, { useState, useMemo } from 'react';
import styles from './DataTable.module.scss';
import { RiArrowDropDownFill, RiArrowDropUpFill } from '@remixicon/react';
import classNames from 'classnames';

type SortDirection = 'asc' | 'desc' | null;

export type Column<TData> = {
  key: keyof TData | 'actions';
  header: string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  render?: (value: TData[keyof TData], item: TData) => React.ReactNode;
};

type DataTableProps<TData> = {
  data: TData[];
  columns: Column<TData>[];
};

export const DataTable = <TData extends Record<string, any>>({
  data,
  columns,
}: DataTableProps<TData>) => {
  const [sortConfig, setSortConfig] = useState<{
    key: keyof TData | null;
    direction: SortDirection;
  }>({ key: '' as keyof TData, direction: null });

  const handleSort = (key: keyof TData) => {
    setSortConfig((current) => {
      // If clicking on a different column, start with ascending sort
      if (current.key !== key) {
        return { key, direction: 'asc' };
      }

      // If clicking on the same column, cycle through: asc -> desc -> null
      const nextDirection =
        current.direction === 'asc'
          ? 'desc'
          : current.direction === 'desc'
            ? null
            : 'asc';

      return {
        key: nextDirection === null ? null : key,
        direction: nextDirection,
      };
    });
  };

  const sortedData = useMemo(() => {
    if (!sortConfig.key || !sortConfig.direction) return data;

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key!];
      const bValue = b[sortConfig.key!];

      // Handle string comparison case-insensitively
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        const comparison = aValue.localeCompare(bValue, undefined, {
          sensitivity: 'base',
        });
        return sortConfig.direction === 'asc' ? comparison : -comparison;
      }

      // Handle number comparison
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

  return (
    <div className={styles.tableContainer}>
      {/* Header */}
      <div className={styles.headerRow}>
        {columns.map((column) => (
          <div
            key={String(column.key)}
            className={classNames(
              {
                [styles.headerCell]: true,
                [styles.sortable]: Boolean(column.sortable),
              },
              styles[`align-${column.align || 'left'}`],
            )}
            onClick={() => column.sortable && handleSort(column.key)}
          >
            <span>{column.header}</span>
            {column.sortable && (
              <div className={styles.sortIndicator}>
                <RiArrowDropUpFill
                  className={classNames(styles.sortIcon, {
                    [styles.active]:
                      sortConfig.key === column.key &&
                      sortConfig.direction === 'asc',
                  })}
                  size={20}
                />
                <RiArrowDropDownFill
                  className={classNames(styles.sortIcon, {
                    [styles.active]:
                      sortConfig.key === column.key &&
                      sortConfig.direction === 'desc',
                  })}
                  size={20}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Body */}
      {sortedData.map((item, index) => (
        <div key={index} className={styles.row}>
          {columns.map((column) => (
            <div
              key={String(column.key)}
              className={`${styles.cell} ${styles[`align-${column.align || 'left'}`]}`}
            >
              {column.render
                ? column.render(item[column.key], item)
                : item[column.key]}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
