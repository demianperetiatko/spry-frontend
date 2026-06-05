import React, { useState, useRef } from 'react';
import { format, isSameDay, addMonths } from 'date-fns';
import { DateRange } from 'react-day-picker';
import {
  RiCloseLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
} from '@remixicon/react';
import { Button } from 'components/forms';
import { Calendar } from 'components/ui/calendar';
import useOnClickOutside from 'globals/hooks/useOnClickOutside';

type DatePickerProps = {
  onApply: (startDate: Date, endDate: Date) => void;
  onCancel: () => void;
  initialStartDate?: Date;
  initialEndDate?: Date;
};

const DatePicker = ({
  onApply,
  onCancel,
  initialStartDate = new Date(),
  initialEndDate = new Date(),
}: DatePickerProps) => {
  const [range, setRange] = useState<DateRange>({
    from: initialStartDate,
    to: initialEndDate,
  });
  const [month, setMonth] = useState<Date>(initialStartDate);
  const containerRef = useRef<HTMLDivElement>(null);

  useOnClickOutside(containerRef, onCancel);

  const formatDate = (date: Date | undefined) => {
    if (!date) return '';
    return format(date, 'MMM dd, yyyy');
  };

  const handleApply = () => {
    if (range.from) {
      onApply(range.from, range.to ?? range.from);
    }
  };

  return (
    <div
      ref={containerRef}
      className="w-129 flex flex-col bg-neutral-0 rounded-lg shadow-[0px_3px_14px_0px_rgba(0,0,0,0.12)]"
    >
      <div className="flex justify-between items-center px-3 py-2.5 border-b border-neutral-30">
        {/*TODO replace with useContent*/}
        <div className="t-body2 font-medium!">Select custom period</div>
        <Button
          onClick={onCancel}
          variant="tertiary"
          size="small"
          className="w-6 h-6 p-1"
        >
          <RiCloseLine size={16} />
        </Button>
      </div>

      <div className="flex items-center justify-center px-3 py-2 relative">
        <Button
          className="absolute z-1 top-2 left-3 w-8 h-8 p-0"
          onClick={() => setMonth((m) => addMonths(m, -1))}
          variant="tertiary"
          size="small"
        >
          <RiArrowLeftSLine size={18} />
        </Button>

        <Calendar
          mode="range"
          selected={range}
          onSelect={(r) => r && setRange(r)}
          month={month}
          onMonthChange={setMonth}
          numberOfMonths={2}
          weekStartsOn={1}
          showOutsideDays={false}
        />

        <Button
          className="absolute z-1 top-2 right-3 w-8 h-8 p-0"
          onClick={() => setMonth((m) => addMonths(m, 1))}
          variant="tertiary"
          size="small"
        >
          <RiArrowRightSLine size={18} />
        </Button>
      </div>

      <div className="flex justify-between items-center px-3 py-2.5 border-t border-neutral-30">
        <div className="t-helper text-neutral-50">
          Selected period:{' '}
          <span className="t-helper text-neutral-80 font-medium">
            {formatDate(range.from)}
            {range.to && range.from && !isSameDay(range.from, range.to)
              ? ` - ${formatDate(range.to)}`
              : ''}
          </span>
        </div>
        <div className="flex gap-3">
          <Button onClick={onCancel} variant="secondary" size="medium">
            Cancel
          </Button>
          <Button onClick={handleApply} variant="primary" size="medium">
            Apply
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DatePicker;
