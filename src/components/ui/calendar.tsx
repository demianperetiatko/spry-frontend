import React from 'react';
import { DayPicker, DayButtonProps } from 'react-day-picker';
import { cn } from 'globals/utils/cn';

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function DayButton({ day, modifiers, className, ...props }: DayButtonProps) {
  const isRangeEdge = modifiers.range_start || modifiers.range_end;
  const isRangeMiddle = modifiers.range_middle;
  const isSingleSelected = modifiers.selected && !isRangeEdge && !isRangeMiddle;
  const isToday = modifiers.today;

  return (
    <button
      {...props}
      className={cn(
        'w-full h-full text-[12px] font-medium font-roboto cursor-pointer flex items-center justify-center rounded-[6px]',
        isRangeEdge && 'bg-yellow-50 text-neutral-80 hover:bg-yellow-60',
        isRangeMiddle &&
          'bg-transparent text-neutral-80 rounded-none hover:bg-neutral-25',
        isSingleSelected && 'bg-yellow-50 text-neutral-80 hover:bg-yellow-55',
        !isRangeEdge &&
          !isRangeMiddle &&
          !isSingleSelected && [
            'text-neutral-70 hover:bg-neutral-25',
            isToday && 'ring-1 ring-inset ring-neutral-70',
          ],
      )}
    >
      {props.children}
    </button>
  );
}

export function Calendar({ className, classNames, ...props }: CalendarProps) {
  return (
    <DayPicker
      className={cn('', className)}
      classNames={{
        months: 'flex gap-4',
        month: 'flex flex-col',
        month_caption: 'flex justify-center relative items-center h-8',
        caption_label:
          'text-[12px] font-medium font-roboto uppercase text-neutral-75 tracking-wider',
        nav: 'hidden',
        month_grid: 'w-full border-collapse',
        weekdays: 'flex',
        weekday:
          'w-[34px] uppercase h-8 text-center text-[12px] font-medium font-roboto text-neutral-50 leading-8',
        weeks: 'flex flex-col gap-[2px]',
        week: 'flex',
        day: 'w-[34px] h-8 p-0 relative',
        day_button: '',
        range_start: 'bg-neutral-20 first:rounded-l-[6px]',
        range_end: 'bg-neutral-20 last:rounded-r-[6px]',
        range_middle:
          'bg-neutral-20 first:rounded-l-[6px] last:rounded-r-[6px]',
        outside: 'invisible pointer-events-none',
        disabled: 'opacity-50 pointer-events-none',
        hidden: 'invisible',
        ...classNames,
      }}
      components={{ DayButton }}
      {...props}
    />
  );
}
