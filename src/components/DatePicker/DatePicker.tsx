import React, { useState, useRef } from 'react';
import { format, isSameDay } from 'date-fns';
import { enUS } from 'date-fns/locale';
import ReactDatePicker, {
  DatePickerProps as ReactDatePickerProps,
} from 'react-datepicker';
import {
  RiCloseLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
} from '@remixicon/react';
import { Button } from 'components/forms';
import useOnClickOutside from 'globals/hooks/useOnClickOutside';

import styles from './DatePicker.module.scss';

type DatePickerProps = ReactDatePickerProps & {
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
  selectsMultiple,
  selectsRange = true,
  ...datePickerProps
}: DatePickerProps) => {
  const [startDate, setStartDate] = useState<Date | null>(initialStartDate);
  const [endDate, setEndDate] = useState<Date | null>(initialEndDate);
  const datePickerRef = useRef<ReactDatePicker>(null);
  const datePickerContainerRef = useRef<HTMLDivElement>(null);

  const customLocale = {
    ...enUS,
    localize: {
      ...enUS.localize,
      day: (day: number) => {
        const days = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
        return days[day];
      },
    },
  };

  useOnClickOutside(datePickerContainerRef, onCancel);

  const formatDate = (date: Date | null) => {
    if (!date) return '';
    return format(date, 'MMM dd, yyyy');
  };

  const handleApply = () => {
    if (startDate) {
      onApply(startDate, endDate || startDate);
    }
  };

  const handleDateChange = (dates: [Date | null, Date | null]) => {
    const [start, end] = dates;
    setStartDate(start);
    setEndDate(end);
  };

  const handleNextMonth = () => {
    if (datePickerRef.current && datePickerRef.current.calendar) {
      datePickerRef.current.calendar.increaseMonth();
    }
  };

  const handlePrevMonth = () => {
    if (datePickerRef.current && datePickerRef.current.calendar) {
      datePickerRef.current.calendar.decreaseMonth();
    }
  };

  return (
    <div className={styles.datePickerContainer} ref={datePickerContainerRef}>
      <div className={styles.datePickerHeader}>
        <div className={styles.datePickerTitle}>Select custom period</div>
        <Button
          onClick={onCancel}
          variant="tertiary"
          size="small"
          className={styles.datePickerCloseButton}
        >
          <RiCloseLine size={16} />
        </Button>
      </div>

      <div className={styles.datePickerCalendarContainer}>
        <div className={styles.datePickerNavigation}>
          <Button
            className={styles.datePickerNavigationPrev}
            onClick={handlePrevMonth}
            variant="tertiary"
            size="small"
          >
            <RiArrowLeftSLine size={18} />
          </Button>
          <Button
            className={styles.datePickerNavigationNext}
            onClick={handleNextMonth}
            variant="tertiary"
            size="small"
          >
            <RiArrowRightSLine size={18} />
          </Button>
        </div>
        <ReactDatePicker
          {...datePickerProps}
          ref={datePickerRef}
          selected={startDate}
          onChange={handleDateChange}
          startDate={startDate}
          endDate={endDate}
          selectsRange={selectsRange}
          inline
          monthsShown={2}
          calendarStartDay={1}
          swapRange={true}
          locale={customLocale}
          renderDayContents={(day: number, date: Date): JSX.Element => {
            return <span>{date.getDate()}</span>;
          }}
        />
      </div>

      <div className={styles.datePickerFooter}>
        <div className={styles.selectedDateLabel}>
          Selected period:{' '}
          <span className={styles.selectedDateValue}>
            {formatDate(startDate)}
            {endDate && startDate && !isSameDay(startDate, endDate)
              ? ` - ${formatDate(endDate)}`
              : ''}
          </span>
        </div>
        <div className={styles.buttonGroup}>
          <Button
            onClick={onCancel}
            variant="secondary"
            size="medium"
            className={styles.cancelButton}
          >
            Cancel
          </Button>
          <Button
            onClick={handleApply}
            variant="primary"
            size="medium"
            className={styles.applyButton}
          >
            Apply
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DatePicker;
