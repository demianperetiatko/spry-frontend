import React from 'react';
import { RiArrowDownLine, RiArrowUpLine } from '@remixicon/react';
import classNames from 'classnames';
import { SortDirection, useSortedData } from './useSortedData';
import { Loading } from 'components/forms';
import TransparentButton from 'components/TransparentButton/TransparentButton';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from 'components/ui/table';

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

const alignClass = {
  left: 'text-left justify-start',
  center: 'text-center justify-center',
  right: 'text-right justify-end [&>*]:ml-auto',
};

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
  const isEmpty = sortedData.length === 0;

  return (
    <div className={classNames('relative', { 'h-full min-h-55': isEmpty })}>
      {isLoading && (
        <Loading
          isLoading={isLoading}
          wrapperClassName="absolute top-0 left-0 w-full h-full rounded-lg bg-white/50 backdrop-blur-sm z-10"
        />
      )}
      <Table
        className={classNames(
          'table-auto min-w-173 rounded-lg',
          { 'border border-neutral-30': border },
          className,
        )}
      >
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            {visibleColumns.map((column, index) => (
              <TableHead
                key={String(column.key)}
                style={{
                  width: column.width,
                  minWidth: column.width,
                  maxWidth: column.width,
                }}
                className={classNames({
                  'min-w-51.5 w-full max-w-0': index === 0,
                  'overflow-visible': column.key === 'actions',
                  'min-w-30.5 max-w-45.5':
                    index !== 0 && column.key !== 'actions' && !column.width,
                })}
                onClick={() =>
                  column.sortable &&
                  handleSort?.(column.key, sortConfig?.direction || 'asc')
                }
              >
                <div
                  className={classNames(
                    'flex items-center select-none t-subheader2 py-1.5 px-2.5 min-w-0',
                    alignClass[column.align || 'left'],
                    { 'cursor-pointer': column.sortable },
                  )}
                >
                  <div
                    className={classNames(
                      'bg-neutral-0 text-neutral-60 py-1 px-1.5 pl-2 rounded-[4px] flex items-center leading-5 hover:bg-neutral-20 hover:[&_svg]:text-neutral-50',
                      {
                        'bg-neutral-20 text-neutral-70 [&_svg]:text-neutral-70 hover:bg-neutral-30':
                          sortConfig?.key === column.key &&
                          (sortConfig?.direction === 'asc' ||
                            sortConfig?.direction === 'desc'),
                      },
                    )}
                  >
                    <span className="truncate w-full block">
                      {column.header}
                    </span>
                    {column.sortable && (
                      <div className="flex ml-1.5 w-4">
                        {(sortConfig?.direction === 'asc' ||
                          sortConfig?.direction === null) && (
                          <TransparentButton
                            className={classNames(
                              'bg-none p-0 flex items-center justify-center w-4 h-4',
                              sortConfig?.key === column.key &&
                                (sortConfig?.direction === 'asc' ||
                                  sortConfig?.direction === null)
                                ? 'text-neutral-70'
                                : 'text-neutral-15',
                            )}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSort?.(column.key);
                            }}
                            aria-label="Sort ascending"
                          >
                            <RiArrowUpLine size={16} />
                          </TransparentButton>
                        )}
                        {sortConfig?.direction === 'desc' && (
                          <TransparentButton
                            className={classNames(
                              'bg-none p-0 flex items-center justify-center w-4 h-4',
                              sortConfig?.key === column.key &&
                                sortConfig?.direction === 'desc'
                                ? 'text-neutral-70'
                                : 'text-neutral-15',
                            )}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSort?.(column.key, 'desc');
                            }}
                            aria-label="Sort descending"
                          >
                            <RiArrowDownLine size={16} />
                          </TransparentButton>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {isEmpty ? (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={visibleColumns.length}
                className="overflow-visible"
              >
                <div className="flex items-center justify-center absolute top-10.5 left-0 right-0 bottom-0">
                  <div className="t-body2 box text-neutral-60 py-6 px-8 inline-block">
                    {noDataMessage}
                  </div>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            sortedData.map((item, index) => (
              <TableRow
                key={index}
                className={classNames({ 'cursor-pointer': onRowClick })}
                onClick={() => onRowClick?.(item)}
              >
                {visibleColumns.map((column, colIndex) => {
                  const rawValue = getNestedValue(item, column.key);
                  const renderedValue = column.render
                    ? column.render(rawValue, item)
                    : rawValue;

                  return (
                    <TableCell
                      key={String(column.key)}
                      style={{
                        width: column.width,
                        minWidth: column.width,
                        maxWidth: column.width,
                      }}
                      className={classNames({
                        'min-w-51.5 w-full max-w-0': colIndex === 0,
                        'overflow-visible': column.key === 'actions',
                        'min-w-30.5 max-w-45.5':
                          colIndex !== 0 &&
                          column.key !== 'actions' &&
                          !column.width,
                      })}
                    >
                      <div
                        className={classNames(
                          'py-3 px-4 flex t-body2 text-neutral-75 w-full',
                          alignClass[column.align || 'left'],
                          {
                            'pr-9': column.align === 'right' && column.sortable,
                          },
                        )}
                      >
                        {renderedValue as React.ReactNode}
                      </div>
                    </TableCell>
                  );
                })}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};
