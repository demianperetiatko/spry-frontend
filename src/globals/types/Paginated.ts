export interface Paginated<T> {
  count: number;
  limit: number;
  offset: number;
  results: T[];
}
