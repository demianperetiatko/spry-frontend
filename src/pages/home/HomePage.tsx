import React, { useEffect, useMemo } from 'react';
import { RiArrowRightLine } from '@remixicon/react';
import {
  addWeeks,
  endOfWeek,
  isWithinInterval,
  parseISO,
  startOfWeek,
} from 'date-fns';
import { toast } from 'react-toastify';
import { PageContainer, PageHeader, Pill, Tooltip } from 'components';
import { Button } from 'components/forms';
// import { Button } from 'components/ui/button'; TODO switch for shadcn component
import { KPICard } from 'components/features';
import MeetingSlot from './MeetingSlot/MeetingSlot';
import { useHome } from 'globals/hooks/useHome';
import { useReserveModal } from 'pages/home/dialogs/ReserveModal/ReserveModal';
import { useAgendaModal } from 'pages/home/dialogs/AgendaModal/AgendaModal';
import classNames from 'classnames';
import { useNavigate } from 'react-router-dom';
import { useProfile } from 'globals/hooks';
import { Meeting } from 'globals/services/homeService';
import { toInt } from 'globals/utils/number';
import { useUpdatingToastSequentially } from 'globals/hooks/useUpdatingToastSequentially';
import styles from './HomePage.module.scss';
import { formatTime } from 'globals/utils/formatTime';
import { logEvent, logEventObject } from 'globals/utils/amplitude';
import {
  AMPLITUDE_EVENT_NAMES,
  AMPLITUDE_EVENTS,
} from 'globals/constants/amplitudeEvents';
import { AgendaReadinessSceleton } from './AgendaReadinessSceleton';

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

const HomePage = () => {
  const navigate = useNavigate();
  const { profile } = useProfile();
  const {
    homeKPIQuery,
    timeSlotsQuery,
    meetingsQuery,
    addAgendaQuery,
    requestAgendaQuery,
    reserveSlotsQuery,
    refreshAllHomeCharts,
  } = useHome();

  useEffect(() => {
    logEventObject(AMPLITUDE_EVENTS.ANALYTICS_OPENED_PRODUCT_LAUNCH_HOME);
  }, []);

  const { modal: reserveModal, invoke: showReserveModal } = useReserveModal();
  const { modal: agendaModal, invoke: showAgendaModal } = useAgendaModal();

  const isFetching = [
    homeKPIQuery.isFetching,
    timeSlotsQuery.isFetching,
    meetingsQuery.isFetching,
  ].some(Boolean);

  const { showToasts } = useUpdatingToastSequentially(!isFetching);

  const handleRefresh = () => {
    showToasts();
    refreshAllHomeCharts();
  };

  const handleReserveSlots = async () => {
    logEventObject(AMPLITUDE_EVENTS.TIME_BLOCKING_OPENED);

    if (!timeSlotsQuery.data) return;

    const result = await showReserveModal({ timeSlots: timeSlotsQuery.data });
    if (result) {
      const selectedTimeSlots = timeSlotsQuery.data.filter((slot) =>
        result.selectedSlots.includes(slot.id),
      );

      reserveSlotsQuery
        .mutateAsync(selectedTimeSlots)
        .then(() => {
          toast.success('Time slots reserved');
        })
        .catch(() => {
          toast.error('Failed to reserve time slots');
        });
    }
  };

  const handleAddAgenda = async (meeting: Meeting) => {
    logEvent(AMPLITUDE_EVENT_NAMES.AGENDA_READINESS_ADD_AGENDA_OPENED);

    const result = await showAgendaModal({
      meetingName: meeting.name,
      meetingDate: meeting.date,
      startTime: meeting.start_time,
      endTime: meeting.end_time,
      members: meeting.members,
      organizer: meeting.organizer,
    });
    if (result) {
      addAgendaQuery
        .mutateAsync({
          meetingId: meeting.id,
          agendaContent: result.agendaContent,
        })
        .then(() => {
          toast.success('Agenda added');
        })
        .catch(() => {
          toast.error('Failed to add agenda');
        });
    }
  };

  const handleRequestAgenda = (meetingId: number) => {
    logEvent(AMPLITUDE_EVENT_NAMES.AGENDA_READINESS_REQUEST_AGENDA_CLICKED);

    requestAgendaQuery.mutateAsync(meetingId, {
      onSuccess: () => {
        toast.success('Agenda requested');
      },
      onError: () => {
        toast.error('Failed to request agenda');
      },
    });
  };

  const renderAgendaStatus = (meeting: Meeting) => {
    if (!meeting.invitation_sent) {
      if (meeting.is_organizer) {
        return (
          <Button
            variant="primary"
            className={styles.addAgenda}
            onClick={() => handleAddAgenda(meeting)}
          >
            Add agenda
          </Button>
        );
      } else {
        return (
          <Button
            variant="secondary"
            className={styles.requestAgenda}
            onClick={() => handleRequestAgenda(meeting.id)}
          >
            Request agenda
          </Button>
        );
      }
    }
    if (meeting.invitation_sent) {
      return <span className={styles.agendaRequested}>Agenda requested!</span>;
    }
  };

  const renderAgendaPill = () => {
    const allMeetings = meetingsQuery.data?.count_all_events ?? 0;
    const meetingsWithoutAgenda = meetingsQuery.data?.meetings.length ?? 0;

    if (allMeetings === 0) {
      return (
        <Pill
          label="You have no upcoming meetings."
          color="info"
          className={styles.agendaPill}
        />
      );
    }

    if (meetingsWithoutAgenda === 0) {
      return (
        <Pill
          label="100% upcoming meetings with agenda!"
          color="success"
          className={styles.agendaPill}
        />
      );
    }

    return (
      <Pill
        label={`${toInt((meetingsWithoutAgenda / allMeetings) * 100)}% upcoming meetings w/o agenda`}
        color="error"
        className={styles.agendaPill}
      />
    );
  };

  const deepWorkAvailabilityText = useMemo(() => {
    const thisWeekSlots =
      timeSlotsQuery.data?.filter((slot) => {
        return isWithinInterval(parseISO(slot.date), {
          start: periods[0].startDate,
          end: periods[0].endDate,
        });
      }) ?? [];

    return `available for deep work ${
      !!thisWeekSlots.length ? 'this week' : 'next week'
    }.`;
  }, [timeSlotsQuery.data]);

  const displayTimeSlots = useMemo(() => {
    if (!timeSlotsQuery.data?.length) return [];

    const thisWeekSlots = timeSlotsQuery.data.filter((slot) => {
      return isWithinInterval(parseISO(slot.date), {
        start: periods[0].startDate,
        end: periods[0].endDate,
      });
    });

    if (thisWeekSlots.length > 0) {
      return thisWeekSlots;
    }

    const nextWeekSlots = timeSlotsQuery.data.filter((slot) => {
      return isWithinInterval(parseISO(slot.date), {
        start: periods[1].startDate,
        end: periods[1].endDate,
      });
    });

    return nextWeekSlots;
  }, [timeSlotsQuery.data]);

  const onMoreClickHandler = () => {
    logEventObject(AMPLITUDE_EVENTS.ANALYTICS_OPENED_HOMEPAGE_MEMBERS);

    navigate('/personal-analytics');
  };

  const hasNoMeetings =
    meetingsQuery.data?.count_all_events === 0 ||
    meetingsQuery.data?.meetings.length === 0;

  return (
    <>
      <PageHeader
        title={`Hi ${profile?.name}`}
        actions={
          <div className={styles.headerActions}>
            <Tooltip overlay="Refresh data">
              <Button
                variant="tertiary"
                onClick={handleRefresh}
                icon="RiLoopRightLine"
                aria-label="Refresh data"
                disabled={isFetching}
              />
            </Tooltip>
          </div>
        }
      />
      <PageContainer>
        <div className={styles.homeCards}>
          <div className={styles.homeCard}>
            <div
              className={classNames(
                styles.homeCardHeader,
                styles.insightsHeader,
              )}
            >
              <h4>Insights this week</h4>
              <Button
                variant="tertiary"
                size="small"
                onClick={onMoreClickHandler}
                className={styles.moreButton}
              >
                More
                <RiArrowRightLine size={14} />
              </Button>
            </div>
            <div className={styles.kpiGrid}>
              {homeKPIQuery.isFetching
                ? Array(3)
                    .fill({})
                    .map((_, index) => (
                      <KPICard
                        key={`skeleton-${index}`}
                        isLoading={true}
                        className={styles.kpiCard}
                        skeletonClassName={styles.kpiCardSkeleton}
                      />
                    ))
                : homeKPIQuery.data?.map((stat) => (
                    <KPICard
                      key={stat.key}
                      title={stat.title}
                      keyValue={stat.key}
                      value={stat.value}
                      typeValue={stat.type_value}
                      change={stat.change}
                      isLoading={false}
                      isPositive={stat.positive}
                      className={styles.kpiCard}
                    />
                  ))}
            </div>
          </div>

          <div className={classNames(styles.homeCard, styles.deepWorkSection)}>
            <div
              className={classNames(
                styles.homeCardHeader,
                styles.deepWorkHeader,
              )}
            >
              <h4>Deep work time management</h4>
              {!timeSlotsQuery.isFetching && !timeSlotsQuery.data?.length && (
                <Pill
                  label="No available time slots"
                  color="info"
                  className={styles.noSlotsPill}
                />
              )}
            </div>
            <div className={styles.deepWorkDescription}>
              {timeSlotsQuery.isFetching || !timeSlotsQuery.data?.length
                ? 'Here we will show the nearest time slots that can be reserved for Deep work.'
                : 'Reserve the nearest free time slots in Google Calendar to ensure time for Deep work.'}
            </div>
            {!timeSlotsQuery.isFetching && !!timeSlotsQuery.data?.length && (
              <div className={styles.deepWorkReserve}>
                <div className={styles.deepWorkSlots}>
                  {`${displayTimeSlots.length} time slots (${formatTime(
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
                  onClick={handleReserveSlots}
                  size="medium"
                  variant="primary"
                  className={styles.deepWorkButton}
                >
                  Reserve in <img src="/calendar.svg" alt="calendar" />
                </Button>
              </div>
            )}
          </div>

          <div className={classNames(styles.homeCard, styles.agendaSection)}>
            <div
              className={classNames(styles.homeCardHeader, styles.agendaHeader)}
            >
              <h4>Agenda readiness</h4>
              {!meetingsQuery.isFetching && renderAgendaPill()}
              <Pill
                label="beta"
                color="default"
                variant="outline"
                rounded
                className={styles.betaPill}
              />
            </div>
            <div
              className={classNames(styles.homeCardContent, styles.meetingList)}
            >
              {hasNoMeetings && (
                <div className={styles.noMeetings}>
                  Here we show the upcoming meetings that have no agenda.
                </div>
              )}
              {meetingsQuery.isFetching ? (
                <AgendaReadinessSceleton />
              ) : (
                periods.map(({ label, startDate, endDate }) => {
                  const filteredMeetings = meetingsQuery.data?.meetings.filter(
                    (meeting) => {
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
                          {filteredMeetings.map(
                            (meeting: Meeting, index: number) => (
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
                            ),
                          )}
                        </div>
                      </div>
                    )
                  );
                })
              )}
            </div>
          </div>
        </div>
      </PageContainer>
      {reserveModal}
      {agendaModal}
    </>
  );
};

export default HomePage;
