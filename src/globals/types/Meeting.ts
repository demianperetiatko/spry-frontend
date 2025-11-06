export interface Meeting<T> {
  key: T;
  title: string;
  value: {
    hours: number;
    percent: number;
  };
}
