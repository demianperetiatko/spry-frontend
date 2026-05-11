import React, { useCallback, useState } from 'react';
import { Dialog } from 'components';
import Checkbox from 'components/forms/Checkbox/Checkbox';
import { Button } from 'components/ui/button';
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
import { logEvent } from 'globals/utils/amplitude';
import getWeekStatus from 'globals/utils/getWeekStatus';
import { useContent } from 'globals/hooks';
import { AMPLITUDE_EVENT_NAMES } from 'globals/constants/amplitudeEvents';
import { cn } from 'globals/utils/cn';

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
  const { getContent } = useContent();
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
        <div className="flex items-center gap-1 t-body2 text-neutral-60 mr-auto">
          {getContent('common.global.table.total')}:
          <span className="font-medium text-neutral-75">
            {calculateTotalSelectedTime()}
          </span>
        </div>
      )}
      <div className="flex items-center gap-3">
        <Button variant="secondary" onClick={onClose}>
          {getContent('common.form.actions.cancel')}
        </Button>
        <Button
          variant="primary"
          onClick={handleSubmit}
          disabled={selectedSlots.length === 0}
          className="flex items-center gap-2"
        >
          {getContent('home.deepWork.reserveBtn')}{' '}
          <img src="/calendar.svg" alt="calendar" className="w-4 h-4" />
        </Button>
      </div>
    </>
  );

  return (
    <Dialog
      isOpen={isOpen}
      onDismiss={onClose}
      title={getContent('home.deepWork.modalTitle')}
      dialogActions={dialogButtons}
      width="480px"
      contentClassName="pt-2 pb-6"
    >
      <div className="flex flex-col gap-6">
        <div className="t-body2 text-neutral-60">
          {getContent('home.deepWork.modalDescription')}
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
              <div className="t-helper font-medium uppercase text-neutral-50 mb-2">
                {getContent(
                  `home.periods.${label === 'THIS WEEK' ? 'thisWeek' : 'nextWeek'}`,
                )}
              </div>
              <div className="flex flex-col gap-3">
                {filteredSlots.length > 0 ? (
                  filteredSlots.map((slot) => (
                    <div
                      key={slot.id}
                      className={cn(
                        'flex items-center justify-between py-3.5 px-4 border border-neutral-25 rounded-lg cursor-pointer transition-colors hover:bg-neutral-15',
                        selectedSlots.includes(slot.id) &&
                          'border-neutral-40 bg-neutral-15',
                      )}
                      onClick={() => handleSlotClick(slot.id)}
                    >
                      <div className="flex flex-col gap-1">
                        <div className="t-body2 font-medium! text-neutral-75 flex items-center gap-1.5">
                          {format(parseISO(slot.date), 'EEEE, MMM d')}
                          <Pill
                            label={formatTime(+slot.duration)}
                            color="default"
                            className="bg-neutral-30 text-neutral-70! px-1.5 py-px"
                          />
                        </div>
                        <div className="t-helper text-neutral-60">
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
                  <div className="flex items-center justify-between py-3.5 px-4 border border-neutral-30 rounded-lg bg-neutral-15 cursor-default t-body2 text-neutral-60">
                    {getContent('home.deepWork.modalNoSlots', {
                      week: label.toLowerCase(),
                    })}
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
