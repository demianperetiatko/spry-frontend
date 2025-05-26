import React from 'react';
import { RiArrowRightLine } from '@remixicon/react';
import {
  parseISO,
  startOfWeek,
  endOfWeek,
  isWithinInterval,
  addWeeks,
} from 'date-fns';
import { toast } from 'react-toastify';
import PageContainer from 'components/layout/PageContainer/PageContainer';
import PageHeader from 'components/layout/PageHeader/PageHeader';
import Pill from 'components/Pill/Pill';
import Button from 'components/forms/Button/Button/Button';
import { Tooltip } from 'components';
import MeetingSlot from './MeetingSlot/MeetingSlot';
import styles from './HomePage.module.scss';
import { KPICard } from 'pages/teamView/analytics/KPICard/KPICard';
import { useHome } from 'globals/hooks/useHome';
import { useReserveModal } from 'pages/home/dialogs/ReserveModal/ReserveModal';
import { useAgendaModal } from 'pages/home/dialogs/AgendaModal/AgendaModal';
import classNames from 'classnames';
import { useNavigate } from 'react-router-dom';
import { useProfile } from 'globals/hooks';
import { Meeting } from 'globals/services/homeService';
import { formatTimeAsMinutes } from 'globals/utils/formatTimeAsMinutes';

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

  const { modal: reserveModal, invoke: showReserveModal } = useReserveModal();
  const { modal: agendaModal, invoke: showAgendaModal } = useAgendaModal();

  const isFetching = [
    homeKPIQuery.isFetching,
    timeSlotsQuery.isFetching,
    meetingsQuery.isFetching,
  ].some(Boolean);

  const handleRefresh = () => {
    refreshAllHomeCharts();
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

  const handleReserveSlots = async () => {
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
    const result = await showAgendaModal({
      meetingName: meeting.name,
      meetingDate: meeting.date,
      startTime: meeting.startTime,
      endTime: meeting.endTime,
      members: meeting.members,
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

  const renderAgendaStatus = (meeting: Meeting) => {
    if (meeting.agendaStatus === 'none') {
      if (meeting.organizer.id === profile?.id) {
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
            onClick={() => {
              requestAgendaQuery.mutateAsync(meeting.id, {
                onSuccess: () => {
                  toast.success('Agenda requested');
                },
                onError: () => {
                  toast.error('Failed to request agenda');
                },
              });
            }}
          >
            Request agenda
          </Button>
        );
      }
    }
    if (meeting.agendaStatus === 'requested') {
      return <span className={styles.agendaRequested}>Agenda requested!</span>;
    }
  };

  const renderAgendaPill = () => {
    const noAgendaPercent = meetingsQuery.data?.noAgendaPercent ?? 0;
    const noMeetings = meetingsQuery.data?.noMeetings ?? false;

    if (noMeetings) {
      return (
        <Pill
          label="You have no upcoming meetings."
          color="info"
          className={styles.agendaPill}
        />
      );
    }

    if (noAgendaPercent === 0) {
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
        label={`${noAgendaPercent.toFixed(2)}% upcoming meetings without agenda`}
        color="error"
        className={styles.agendaPill}
      />
    );
  };

  return (
    <>
      <PageHeader
        title={`Hi ${profile?.name}`}
        actions={
          <div className={styles.headerActions}>
            <Tooltip overlay="Refresh data">
              <Button
                variant="secondary"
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
              <h3>Insights This Week</h3>
              <Button
                variant="tertiary"
                size="small"
                onClick={() => navigate('/personal-analytics')}
              >
                More
                <RiArrowRightLine size={16} />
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
                        className={styles.homeKpiCard}
                      />
                    ))
                : homeKPIQuery.data?.map((stat) => (
                    <KPICard
                      key={stat.title}
                      title={stat.title}
                      value={stat.value}
                      change={stat.change}
                      className={styles.homeKpiCard}
                      isLoading={false}
                    />
                  ))}
            </div>
          </div>

          <div className={classNames(styles.homeCard, styles.deepWorkSection)}>
            <h3
              className={classNames(
                styles.homeCardHeader,
                styles.deepWorkHeader,
              )}
            >
              Deep Work Time Management
            </h3>
            <div className={styles.deepWorkDescription}>
              Reserve the nearest free time slots in Google Calendar to ensure
              time for Deep work.
            </div>
            <div className={styles.deepWorkReserve}>
              <div>
                <div className={styles.deepWorkSlots}>
                  {`${timeSlotsQuery.data?.length} time slots (${formatTimeAsMinutes(
                    timeSlotsQuery.data?.reduce(
                      (acc, curr) => acc + curr.duration,
                      0,
                    ),
                  )})`}
                </div>
                <div className={styles.deepWorkSubtext}>
                  available for deep work this week.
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
          </div>

          <div className={classNames(styles.homeCard, styles.agendaSection)}>
            <div
              className={classNames(styles.homeCardHeader, styles.agendaHeader)}
            >
              <h3>Agenda Readiness</h3>
              {renderAgendaPill()}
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
              {periods.map(({ label, startDate, endDate }) => {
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
                  filteredMeetings.length > 0 && (
                    <div key={label}>
                      <div className={styles.meetingWeekLabel}>{label}</div>
                      <div className={styles.meetingWeekContent}>
                        {filteredMeetings.map((meeting, index) => (
                          <MeetingSlot
                            key={index}
                            name={meeting.name}
                            date={meeting.date}
                            startTime={meeting.startTime}
                            endTime={meeting.endTime}
                            members={meeting.members}
                          >
                            {renderAgendaStatus(meeting)}
                          </MeetingSlot>
                        ))}
                      </div>
                    </div>
                  )
                );
              })}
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
