import React, { useCallback, useState } from 'react';
import { Dialog } from 'components';
import Checkbox from 'components/forms/Checkbox/Checkbox';
import Button from 'components/forms/Button/Button/Button';
import { TimeSlot } from 'globals/services/homeService';
import {
  addWeeks,
  endOfWeek,
  format,
  isWithinInterval,
  parse,
  parseISO,
  startOfWeek,
} from 'date-fns';
import Pill from 'components/Pill/Pill';
import { usePromiseModal } from '@prezly/react-promise-modal';
import { formatTime } from 'globals/utils/formatTime';
import styles from './ReserveModal.module.scss';
import { logEvent } from 'globals/utils/amplitude';
import getWeekStatus from 'globals/utils/getWeekStatus';
import { AMPLITUDE_EVENT_NAMES } from 'globals/constants/amplitudeEvents';

export type ReserveModalValues = {
  selectedSlots: string[];
};

type ReserveModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: ReserveModalValues) => void;
  timeSlots: TimeSlot[];
};

const periods = [
  {
    label: 'THIS WEEK',
    startDate: startOfWeek(new Date(), { weekStartsOn: 1 }),
    endDate: endOfWeek(new Date(), { weekStartsOn: 1 }),
  },
  {
    label: 'NEXT WEEK',
    startDate: startOfWeek(addWeeks(new Date(), 1), { weekStartsOn: 1 }),
    endDate: endOfWeek(addWeeks(new Date(), 1), { weekStartsOn: 1 }),
  },
];

export const ReserveModal = ({
  isOpen,
  onClose,
  onSubmit,
  timeSlots,
}: ReserveModalProps) => {
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);

  const handleSlotChange = useCallback((slotId: string) => {
    setSelectedSlots((prevSelectedSlots) => {
      const isCurrentlySelected = prevSelectedSlots.includes(slotId);
      if (isCurrentlySelected) {
        return prevSelectedSlots.filter((id) => id !== slotId);
      } else {
        return [...prevSelectedSlots, slotId];
      }
    });
  }, []);

  const handleSlotClick = (slotId: string) => {
    handleSlotChange(slotId);
  };

  const formatSlotTime = (startTime: string, endTime: string, date: string) => {
    const referenceDate = parseISO(date);
    return `${format(parse(startTime, 'HH:mm:ss', referenceDate), 'h:mm aaa')} - ${format(parse(endTime, 'HH:mm:ss', referenceDate), 'h:mm aaa')}`;
  };

  const calculateTotalSelectedTime = () => {
    const selectedSlotData = timeSlots?.filter((slot) =>
      selectedSlots.includes(slot.id),
    );
    const totalHours = selectedSlotData?.reduce(
      (total, slot) => +total + +slot.duration,
      0,
    );
    return typeof totalHours === 'number' ? formatTime(totalHours) : totalHours;
  };

  const handleSubmit = () => {
    onSubmit({ selectedSlots });
  };

  const dialogButtons = (
    <>
      {selectedSlots.length > 0 && (
        <div className={styles.totalTime}>
          Total:
          <span className={styles.totalTimeValue}>
            {calculateTotalSelectedTime()}
          </span>
        </div>
      )}
      <div className={styles.buttonGroup}>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleSubmit}
          disabled={selectedSlots.length === 0}
          className={styles.reserveButton}
        >
          Reserve in <img src="/calendar.svg" alt="calendar" />
        </Button>
      </div>
    </>
  );

  return (
    <Dialog
      isOpen={isOpen}
      onDismiss={onClose}
      title="Reserve time slots"
      dialogActions={dialogButtons}
      width="480px"
      contentClassName={styles.reserveModal}
    >
      <div className={styles.reserveModalContainer}>
        <div className={styles.reserveModalDescription}>
          Specify which time slots will be reserved in your Google Calendar.
        </div>

        {periods.map(({ label, startDate, endDate }) => {
          const filteredSlots =
            timeSlots?.filter((slot) => {
              const slotDate = parseISO(slot.date);
              return isWithinInterval(slotDate, {
                start: startDate,
                end: endDate,
              });
            }) || [];

          return (
            <div key={label}>
              <div className={styles.timeSlotWeekLabel}>{label}</div>
              <div className={styles.timeSlotWeekContent}>
                {filteredSlots.length > 0 ? (
                  filteredSlots.map((slot) => (
                    <div
                      key={slot.id}
                      className={`${styles.slotItem} ${selectedSlots.includes(slot.id) ? styles.checked : ''}`}
                      onClick={() => handleSlotClick(slot.id)}
                    >
                      <div className={styles.slotInfo}>
                        <div className={styles.slotTime}>
                          {format(parseISO(slot.date), 'EEEE, MMM d')}
                          <Pill
                            label={formatTime(+slot.duration)}
                            color="default"
                            className={styles.slotDuration}
                          />
                        </div>
                        <div className={styles.slotInterval}>
                          {formatSlotTime(
                            slot.startTime,
                            slot.endTime,
                            slot.date,
                          )}
                        </div>
                      </div>
                      <Checkbox
                        value={selectedSlots.includes(slot.id)}
                        onChange={() => handleSlotChange(slot.id)}
                      />
                    </div>
                  ))
                ) : (
                  <div className={`${styles.slotItem} ${styles.emptySlotItem}`}>
                    No available slots {label.toLowerCase()}.
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Dialog>
  );
};

export const useReserveModal = () => {
  return usePromiseModal<ReserveModalValues, { timeSlots: TimeSlot[] }>(
    ({ show, onDismiss, onSubmit, timeSlots }) => {
      const onCloseHandler = () => {
        logEvent(AMPLITUDE_EVENT_NAMES.TIME_BLOCKING_ACTION, {
          Result: 'Cancelled',
          'Number of Slots': '',
          'Week Type': '',
        });

        onDismiss();
      };
      const onSubmitHandler = (values: ReserveModalValues) => {
        const weekType = [
          ...new Set(values?.selectedSlots?.map(getWeekStatus) ?? []),
        ].join(', ');

        logEvent(AMPLITUDE_EVENT_NAMES.TIME_BLOCKING_ACTION, {
          Result: 'Time Blocked',
          'Number of Slots': values.selectedSlots.length,
          'Week Type': weekType,
        });

        onSubmit(values);
      };
      return (
        <ReserveModal
          isOpen={show}
          onClose={onCloseHandler}
          onSubmit={onSubmitHandler}
          timeSlots={timeSlots}
        />
      );
    },
  );
};

export default ReserveModal;
