import React, { useMemo } from 'react';
import classNames from 'classnames';
import { isWithinInterval, parseISO } from 'date-fns';
import { Pill } from 'components';
import { Button } from 'components/ui/button';
import { formatTime } from 'globals/utils/formatTime';
import styles from '../HomePage.module.scss';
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
    <div className={classNames(styles.homeCard, styles.deepWorkSection)}>
      <div className={classNames(styles.homeCardHeader, styles.deepWorkHeader)}>
        <h4>{getContent('home.deepWork.title')}</h4>
        {!isFetching && !timeSlots?.length && (
          <Pill
            label={getContent('home.deepWork.noSlots')}
            color="info"
            className={styles.noSlotsPill}
          />
        )}
      </div>
      <div className={styles.deepWorkDescription}>
        {isFetching || !timeSlots?.length
          ? getContent('home.deepWork.descriptionEmpty')
          : getContent('home.deepWork.description')}
      </div>
      {!isFetching && !!timeSlots?.length && (
        <div className={styles.deepWorkReserve}>
          <div className={styles.deepWorkSlots}>
            {`${displayTimeSlots.length} ${getContent('home.deepWork.timeSlots')} (${formatTime(
              displayTimeSlots.reduce(
                (acc, curr) => +acc + +curr.duration,
                0,
              ) ?? 0,
            )})`}
            <div className={styles.deepWorkSubtext}>
              {deepWorkAvailabilityText}
            </div>
          </div>
          <Button
            onClick={onReserveClick}
            size="medium"
            variant="primary"
            className={styles.deepWorkButton}
          >
            {getContent('home.deepWork.reserveBtn')}{' '}
            <img src="/calendar.svg" alt="calendar" />
          </Button>
        </div>
      )}
    </div>
  );
};
