import type { Paginated } from 'globals/types';
import React from 'react';

export interface PaginationProps<T = any> extends React.ComponentProps<'nav'> {
  data: Paginated<T> | undefined;
  onPageChange: (offset: number) => void;
  maxVisiblePages?: number;
  isLoading?: boolean;
  isDisabled?: boolean;
}

export interface PaginationState {
  totalPages: number;
  currentPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  pageNumbers: (number | string)[];
}
