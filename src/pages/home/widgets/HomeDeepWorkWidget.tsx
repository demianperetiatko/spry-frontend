import React, { useMemo } from 'react';
import { isWithinInterval, parseISO } from 'date-fns';
import { Pill } from 'components';
import { Button } from 'components/ui/button';
import { formatTime } from 'globals/utils/formatTime';
import { useContent } from 'globals/hooks/useContent';

type HomeDeepWorkWidgetProps = {
  isFetching: boolean;
  timeSlots: any[];
  periods: any[];
  onReserveClick: () => void;
};

export const HomeDeepWorkWidget = ({
  isFetching,
  timeSlots,
  periods,
  onReserveClick,
}: HomeDeepWorkWidgetProps) => {
  const { getContent } = useContent();

  const displayTimeSlots = useMemo(() => {
    if (!timeSlots?.length) return [];
    const thisWeekSlots = timeSlots.filter((slot) => {
      return isWithinInterval(parseISO(slot.date), {
        start: periods[0].startDate,
        end: periods[0].endDate,
      });
    });
    if (thisWeekSlots.length > 0) return thisWeekSlots;

    return timeSlots.filter((slot) => {
      return isWithinInterval(parseISO(slot.date), {
        start: periods[1].startDate,
        end: periods[1].endDate,
      });
    });
  }, [timeSlots, periods]);

  const deepWorkAvailabilityText = useMemo(() => {
    const thisWeekSlots =
      timeSlots?.filter((slot) => {
        return isWithinInterval(parseISO(slot.date), {
          start: periods[0].startDate,
          end: periods[0].endDate,
        });
      }) ?? [];

    return !!thisWeekSlots.length
      ? getContent('home.deepWork.availableThisWeek')
      : getContent('home.deepWork.availableNextWeek');
  }, [timeSlots, periods, getContent]);

  return (
    <div className="p-5 flex flex-col border border-neutral-25 rounded-xl gap-4">
      <div className="flex items-center gap-3 text-neutral-75">
        <h4>{getContent('home.deepWork.title')}</h4>
        {!isFetching && !timeSlots?.length && (
          <Pill
            label={getContent('home.deepWork.noSlots')}
            color="info"
            className="px-2 py-0.75 t-body2! font-medium"
          />
        )}
      </div>
      <div className="t-helper text-neutral-60">
        {isFetching || !timeSlots?.length
          ? getContent('home.deepWork.descriptionEmpty')
          : getContent('home.deepWork.description')}
      </div>
      {!isFetching && !!timeSlots?.length && (
        <div className="flex items-center justify-between border border-neutral-25 rounded-lg bg-neutral-15 p-4">
          <div>
            <div className="t-body2 font-medium! text-neutral-75">
              {`${displayTimeSlots.length} ${getContent('home.deepWork.timeSlots')} (${formatTime(
                displayTimeSlots.reduce(
                  (acc, curr) => +acc + +curr.duration,
                  0,
                ) ?? 0,
              )})`}
            </div>
            <div className="t-helper text-neutral-60">
              {deepWorkAvailabilityText}
            </div>
          </div>
          <Button
            onClick={onReserveClick}
            size="medium"
            variant="primary"
            className="flex items-center gap-2"
          >
            {getContent('home.deepWork.reserveBtn')}{' '}
            <img src="/calendar.svg" alt="calendar" className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
};
