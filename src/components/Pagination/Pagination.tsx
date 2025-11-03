import React from 'react';
import { usePaginationCalculation } from './hooks/usePaginationCalculation';
import { isActionDisabled } from './utils/stateHelpers';
import type { PaginationProps } from './types';

import {
  PaginationBase,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from './components';

const Pagination = ({
  data,
  onPageChange,
  maxVisiblePages = 7,
  isLoading = false,
  isDisabled = false,
  className,
  ...props
}: PaginationProps) => {
  const { totalPages, currentPage, hasNextPage, hasPreviousPage, pageNumbers } =
    usePaginationCalculation(
      data?.count ?? 0,
      data?.limit ?? 20,
      data?.offset ?? 0,
      maxVisiblePages,
    );

  if (!data) {
    return null;
  }

  const disabled = isActionDisabled(isLoading, isDisabled);

  const handlePageClick = (pageNumber: number) => {
    if (disabled) return;
    const newOffset = (pageNumber - 1) * data.limit;
    onPageChange(newOffset);
  };

  const handlePreviousClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!disabled && hasPreviousPage) {
      const newOffset = data.offset - data.limit;
      onPageChange(newOffset);
    }
  };

  const handleNextClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!disabled && hasNextPage) {
      const newOffset = data.offset + data.limit;
      onPageChange(newOffset);
    }
  };

  // If only one page, don't show pagination
  if (totalPages <= 1) {
    return null;
  }

  return (
    <PaginationBase className={className} {...props}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            disabled={disabled || !hasPreviousPage}
            onClick={handlePreviousClick}
          />
        </PaginationItem>

        {pageNumbers.map((pageNum, idx) => (
          <PaginationItem key={`page-${pageNum}-${idx}`}>
            {typeof pageNum === 'string' ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink
                isActive={pageNum === currentPage}
                onClick={(e) => {
                  e.preventDefault();
                  handlePageClick(pageNum as number);
                }}
                href={`#page-${pageNum}`}
                disabled={disabled}
              >
                {pageNum}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            disabled={disabled || !hasNextPage}
            onClick={handleNextClick}
          />
        </PaginationItem>
      </PaginationContent>
    </PaginationBase>
  );
};

export default Pagination;
