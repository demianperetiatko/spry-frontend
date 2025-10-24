import { calculatePaginationDetails } from '../utils/paginationCalculator';
import type { PaginationState } from '../types';

export const usePaginationCalculation = (
  count: number,
  limit: number,
  offset: number,
  maxVisiblePages: number = 7,
): PaginationState => {
  return calculatePaginationDetails(count, limit, offset, maxVisiblePages);
};
