import React from 'react';
import styles from './DataTable.module.scss';
import { RiArrowDownLine, RiArrowUpLine } from '@remixicon/react';
import classNames from 'classnames';
import { SortDirection, useSortedData } from './useSortedData';
import { Loading } from 'components/forms';
import TransparentButton from 'components/TransparentButton/TransparentButton';

type NestedPaths<T> = {
  [K in keyof T & string]: T[K] extends Record<string, any>
    ? K | `${K}.${keyof T[K] & string}`
    : K;
}[keyof T & string];

export type KeyPath<T> = keyof T | NestedPaths<T>;

export type Column<TData> = {
  key: KeyPath<TData> | 'actions';
  header: React.ReactNode;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  width?: string;
  hidden?: boolean;
  render?: (value: TData[keyof TData], item: TData) => React.ReactNode;
};

type DataTableProps<TData> = {
  data: TData[];
  columns: Column<TData>[];
  isLoading?: boolean;
  border?: boolean;
  className?: string;
  defaultSortConfig?: {
    key: KeyPath<TData>;
    direction: SortDirection;
  };
  useLocalSort?: boolean;
  onSort?: (key: KeyPath<TData>, direction?: SortDirection) => void;
  onRowClick?: (item: TData) => void;
  noDataMessage?: React.ReactNode;
};

function getNestedValue<T extends Record<string, any>>(
  obj: T,
  path: KeyPath<T>,
): any {
  if (typeof path !== 'string' || !path.includes('.')) {
    return path === 'actions' ? undefined : obj[path as keyof T];
  }

  return path.split('.').reduce(
    (prev, curr) => {
      return prev && typeof prev === 'object' && curr in prev
        ? prev[curr]
        : undefined;
    },
    obj as Record<string, any>,
  );
}

export const DataTable = <TData extends Record<string, any>>({
  data,
  columns,
  isLoading,
  border = true,
  className,
  defaultSortConfig,
  useLocalSort = true,
  onSort,
  onRowClick,
  noDataMessage = 'No data available',
}: DataTableProps<TData>) => {
  const sortResult = useSortedData(
    data,
    defaultSortConfig?.key,
    defaultSortConfig?.direction,
  );
  const { sortedData, sortConfig, handleSort } = useLocalSort
    ? sortResult
    : {
        sortedData: data,
        sortConfig: defaultSortConfig,
        handleSort: (key: KeyPath<TData>, direction?: SortDirection) => {
          onSort?.(key, direction);
        },
      };

  const visibleColumns = columns.filter((column) => !column.hidden);
  return (
    <div
      className={classNames(styles.tableContainer, {
        [styles.noData]: sortedData.length === 0,
      })}
    >
      {isLoading && (
        <Loading isLoading={isLoading} wrapperClassName={styles.loading} />
      )}
      <table
        className={classNames(styles.dataTable, className, {
          [styles.border]: border,
        })}
      >
        <thead>
          <tr>
            {visibleColumns.map((column, index) => (
              <th
                key={String(column.key)}
                style={{
                  width: column.width,
                  minWidth: column.width,
                  maxWidth: column.width,
                }}
                className={classNames({
                  [styles.firstColumn]: index === 0,
                  [styles.actionsColumn]: column.key === 'actions',
                  [styles.standardColumn]:
                    index !== 0 && column.key !== 'actions' && !column.width,
                })}
                onClick={() =>
                  column.sortable &&
                  handleSort?.(column.key, sortConfig?.direction || 'asc')
                }
              >
                <div
                  className={classNames(
                    {
                      [styles.headerCell]: true,
                      [styles.sortable]: Boolean(column.sortable),
                    },
                    styles[`align-${column.align || 'left'}`],
                  )}
                >
                  <div
                    className={classNames(styles.headerCellContent, {
                      [styles.active]:
                        sortConfig?.key === column.key &&
                        (sortConfig?.direction === 'asc' ||
                          sortConfig?.direction === 'desc'),
                    })}
                  >
                    <span className={styles.truncateText}>{column.header}</span>
                    {column.sortable && (
                      <div className={styles.sortIndicator}>
                        {(sortConfig?.direction === 'asc' ||
                          sortConfig?.direction === null) && (
                          <TransparentButton
                            className={classNames(styles.sortButton, {
                              [styles.active]:
                                sortConfig?.key === column.key &&
                                (sortConfig?.direction === 'asc' ||
                                  sortConfig?.direction === null),
                            })}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSort?.(column.key);
                            }}
                            aria-label="Sort ascending"
                          >
                            {(sortConfig?.direction === 'asc' ||
                              sortConfig?.direction === null) && (
                              <RiArrowUpLine size={16} />
                            )}
                          </TransparentButton>
                        )}
                        {sortConfig?.direction === 'desc' && (
                          <TransparentButton
                            className={classNames(styles.sortButton, {
                              [styles.active]:
                                sortConfig?.key === column.key &&
                                sortConfig?.direction === 'desc',
                            })}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSort?.(column.key, 'desc');
                            }}
                            aria-label="Sort descending"
                          >
                            {sortConfig?.direction === 'desc' && (
                              <RiArrowDownLine size={16} />
                            )}
                          </TransparentButton>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.length === 0 ? (
            <tr>
              <td
                colSpan={visibleColumns.length}
                className={styles.noDataContainer}
              >
                <div className={styles.noDataMessage}>{noDataMessage}</div>
              </td>
            </tr>
          ) : (
            sortedData.map((item, index) => (
              <tr
                key={index}
                className={classNames(styles.row, {
                  [styles.clickable]: onRowClick,
                })}
                onClick={() => onRowClick?.(item)}
              >
                {visibleColumns.map((column, colIndex) => {
                  const rawValue = getNestedValue(item, column.key);
                  const renderedValue = column.render
                    ? column.render(rawValue, item)
                    : rawValue;

                  return (
                    <td
                      key={String(column.key)}
                      style={{
                        width: column.width,
                        minWidth: column.width,
                        maxWidth: column.width,
                      }}
                      className={classNames({
                        [styles.firstColumn]: colIndex === 0,
                        [styles.actionsColumn]: column.key === 'actions',
                        [styles.standardColumn]:
                          colIndex !== 0 &&
                          column.key !== 'actions' &&
                          !column.width,
                      })}
                    >
                      <div
                        className={classNames(
                          styles.cell,
                          styles[`align-${column.align || 'left'}`],
                          {
                            [styles.sortable]: column.sortable,
                          },
                        )}
                      >
                        {renderedValue as React.ReactNode}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
