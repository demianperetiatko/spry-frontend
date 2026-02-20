export interface Meeting<T> {
  key: T;
  title: string;
  value: MeetingValue;
}

export type MeetingValue = {
  hours: number;
  percent: number;
};
