import type { PaginationState } from 'components/Pagination/types';

const calculateBasicPaginationState = (
  count: number,
  limit: number,
  offset: number,
) => {
  const totalPages = Math.ceil(count / limit);
  const currentPage = Math.floor(offset / limit) + 1;

  return {
    totalPages,
    currentPage,
    hasNextPage: offset + limit < count,
    hasPreviousPage: offset > 0,
  };
};

const calculatePageRange = (
  currentPage: number,
  totalPages: number,
  maxVisiblePages: number,
) => {
  const halfWindow = Math.floor(maxVisiblePages / 2);
  let startPage = Math.max(1, currentPage - halfWindow);
  const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  // Adjust start if we're near the end
  const visibleCount = endPage - startPage + 1;
  if (visibleCount < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  return { startPage, endPage };
};

const buildPageNumbers = (
  startPage: number,
  endPage: number,
  totalPages: number,
): (number | string)[] => {
  const pageNumbers: (number | string)[] = [];

  // Add first page with ellipsis if needed
  if (startPage > 1) {
    pageNumbers.push(1);
    if (startPage > 2) {
      pageNumbers.push('...');
    }
  }

  // Add page range
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  // Add last page with ellipsis if needed
  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      pageNumbers.push('...');
    }
    pageNumbers.push(totalPages);
  }

  return pageNumbers;
};

const calculatePaginationDetails = (
  count: number,
  limit: number,
  offset: number,
  maxVisiblePages: number = 7,
): PaginationState => {
  const basePaginationState = calculateBasicPaginationState(
    count,
    limit,
    offset,
  );
  const pageRange = calculatePageRange(
    basePaginationState.currentPage,
    basePaginationState.totalPages,
    maxVisiblePages,
  );
  const pageNumbers = buildPageNumbers(
    pageRange.startPage,
    pageRange.endPage,
    basePaginationState.totalPages,
  );

  return {
    ...basePaginationState,
    pageNumbers,
  };
};

export {
  calculateBasicPaginationState,
  calculatePageRange,
  calculatePaginationDetails,
  buildPageNumbers,
};
