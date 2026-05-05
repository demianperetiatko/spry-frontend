import React from 'react';
import classNames from 'classnames';
import { isWithinInterval, parseISO } from 'date-fns';
import { Pill } from 'components';
import { Button } from 'components/ui/button';
import MeetingSlot from '../MeetingSlot/MeetingSlot';
import { AgendaReadinessSceleton } from '../AgendaReadinessSceleton';
import styles from '../HomePage.module.scss';
import { useContent } from 'globals/hooks/useContent';
import { Meeting } from 'globals/services/homeService';
import { toInt } from 'globals/utils/number';

type HomeAgendaWidgetProps = {
  isFetching: boolean;
  meetingsQueryData: any;
  periods: any[];
  onAddAgenda: (meeting: Meeting) => void;
  onRequestAgenda: (meetingId: number) => void;
};

export const HomeAgendaWidget = ({
  isFetching,
  meetingsQueryData,
  periods,
  onAddAgenda,
  onRequestAgenda,
}: HomeAgendaWidgetProps) => {
  const { getContent } = useContent();

  const hasNoMeetings =
    meetingsQueryData?.count_all_events === 0 ||
    meetingsQueryData?.meetings.length === 0;

  const renderAgendaStatus = (meeting: Meeting) => {
    if (!meeting.invitation_sent) {
      if (meeting.is_organizer) {
        return (
          <Button
            variant="primary"
            className={styles.addAgenda}
            onClick={() => onAddAgenda(meeting)}
          >
            {getContent('home.agenda.addBtn')}
          </Button>
        );
      } else {
        return (
          <Button
            variant="secondary"
            className={styles.requestAgenda}
            onClick={() => onRequestAgenda(meeting.id)}
          >
            {getContent('home.agenda.requestBtn')}
          </Button>
        );
      }
    }
    if (meeting.invitation_sent) {
      return (
        <span className={styles.agendaRequested}>
          {getContent('home.agenda.requested')}
        </span>
      );
    }
  };

  const renderAgendaPill = () => {
    const allMeetings = meetingsQueryData?.count_all_events ?? 0;
    const meetingsWithoutAgenda = meetingsQueryData?.meetings.length ?? 0;

    if (allMeetings === 0) {
      return (
        <Pill
          label={getContent('home.agenda.pillEmpty')}
          color="info"
          className={styles.agendaPill}
        />
      );
    }

    if (meetingsWithoutAgenda === 0) {
      return (
        <Pill
          label={getContent('home.agenda.pillFull')}
          color="success"
          className={styles.agendaPill}
        />
      );
    }

    return (
      <Pill
        label={`${toInt((meetingsWithoutAgenda / allMeetings) * 100)}${getContent('home.agenda.pillPartial')}`}
        color="error"
        className={styles.agendaPill}
      />
    );
  };

  return (
    <div className={classNames(styles.homeCard, styles.agendaSection)}>
      <div className={classNames(styles.homeCardHeader, styles.agendaHeader)}>
        <h4>{getContent('home.agenda.title')}</h4>
        {!isFetching && renderAgendaPill()}
        <Pill
          label={getContent('home.agenda.betaPill')}
          color="default"
          variant="outline"
          rounded
          className={styles.betaPill}
        />
      </div>
      <div className={classNames(styles.homeCardContent, styles.meetingList)}>
        {hasNoMeetings && (
          <div className={styles.noMeetings}>
            {getContent('home.agenda.noMeetingsContent')}
          </div>
        )}
        {isFetching ? (
          <AgendaReadinessSceleton />
        ) : (
          periods.map(({ label, startDate, endDate }) => {
            const filteredMeetings = meetingsQueryData?.meetings.filter(
              (meeting: Meeting) => {
                const meetingDate = parseISO(meeting.date);
                return isWithinInterval(meetingDate, {
                  start: startDate,
                  end: endDate,
                });
              },
            );

            return (
              filteredMeetings &&
              !!filteredMeetings.length && (
                <div key={label}>
                  <div className={styles.meetingWeekLabel}>{label}</div>
                  <div className={styles.meetingWeekContent}>
                    {filteredMeetings.map((meeting: Meeting, index: number) => (
                      <MeetingSlot
                        key={index}
                        name={meeting.name}
                        date={meeting.date}
                        startTime={meeting.start_time}
                        endTime={meeting.end_time}
                        members={meeting.members}
                        organizer={meeting.organizer}
                      >
                        {renderAgendaStatus(meeting)}
                      </MeetingSlot>
                    ))}
                  </div>
                </div>
              )
            );
          })
        )}
      </div>
    </div>
  );
};
