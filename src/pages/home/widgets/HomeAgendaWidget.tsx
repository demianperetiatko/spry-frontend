import React from 'react';
import { isWithinInterval, parseISO } from 'date-fns';
import { Pill } from 'components';
import { Button } from 'components/ui/button';
import MeetingSlot from '../MeetingSlot/MeetingSlot';
import { AgendaReadinessSceleton } from '../AgendaReadinessSceleton';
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
          <Button variant="primary" onClick={() => onAddAgenda(meeting)}>
            {getContent('home.agenda.addBtn')}
          </Button>
        );
      } else {
        return (
          <Button
            variant="secondary"
            onClick={() => onRequestAgenda(meeting.id)}
          >
            {getContent('home.agenda.requestBtn')}
          </Button>
        );
      }
    }
    if (meeting.invitation_sent) {
      return (
        <span className="t-body2 text-neutral-60 p-1">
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
          className="px-2 py-0.75 t-body2! font-medium"
        />
      );
    }

    if (meetingsWithoutAgenda === 0) {
      return (
        <Pill
          label={getContent('home.agenda.pillFull')}
          color="success"
          className="px-2 py-0.75 t-body2! font-medium"
        />
      );
    }

    return (
      <Pill
        label={getContent('home.agenda.pillPartial', {
          percent: toInt((meetingsWithoutAgenda / allMeetings) * 100),
        })}
        color="error"
        className="px-2 py-0.75 t-body2! font-medium"
      />
    );
  };

  return (
    <div className="p-5 flex flex-col border border-neutral-25 rounded-xl gap-5">
      <div className="flex items-center gap-3 text-neutral-75">
        <h4>{getContent('home.agenda.title')}</h4>
        {!isFetching && renderAgendaPill()}
        <Pill
          label={getContent('home.agenda.betaPill')}
          color="default"
          variant="outline"
          rounded
          className="ml-auto"
        />
      </div>
      <div className="flex flex-col gap-6">
        {hasNoMeetings && (
          <div className="t-helper text-neutral-60">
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
                  <div className="t-helper font-medium! uppercase text-neutral-50 mb-2">
                    {label}
                  </div>
                  <div className="flex flex-col gap-3">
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
