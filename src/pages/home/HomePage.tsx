import React, { useEffect, useMemo } from 'react';
import { addWeeks, endOfWeek, startOfWeek } from 'date-fns';
import { toast } from 'react-toastify';
import { PageContainer, PageHeader, Tooltip } from 'components';
import { HomeInsightsWidget } from './widgets/HomeInsightsWidget';
import { HomeDeepWorkWidget } from './widgets/HomeDeepWorkWidget';
import { HomeAgendaWidget } from './widgets/HomeAgendaWidget';
import { Button } from 'components/forms';
// import { Button } from 'components/ui/button'; TODO switch for shadcn component
import { useHome } from 'globals/hooks/useHome';
import { useReserveModal } from 'pages/home/dialogs/ReserveModal/ReserveModal';
import { useAgendaModal } from 'pages/home/dialogs/AgendaModal/AgendaModal';
import { useNavigate } from 'react-router-dom';
import { useProfile } from 'globals/hooks';
import { Meeting } from 'globals/services/homeService';
import { useUpdatingToastSequentially } from 'globals/hooks/useUpdatingToastSequentially';
import styles from './HomePage.module.scss';
import { logEvent, logEventObject } from 'globals/utils/amplitude';
import {
  AMPLITUDE_EVENT_NAMES,
  AMPLITUDE_EVENTS,
} from 'globals/constants/amplitudeEvents';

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

  const onMoreClickHandler = () => {
    logEventObject(AMPLITUDE_EVENTS.ANALYTICS_OPENED_HOMEPAGE_MEMBERS);

    navigate('/personal-analytics');
  };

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
          <HomeInsightsWidget
            isFetching={homeKPIQuery.isFetching}
            data={homeKPIQuery.data || []}
            onMoreClick={onMoreClickHandler}
          />
          <HomeDeepWorkWidget
            isFetching={timeSlotsQuery.isFetching}
            timeSlots={timeSlotsQuery.data || []}
            periods={periods}
            onReserveClick={handleReserveSlots}
          />
          <HomeAgendaWidget
            isFetching={meetingsQuery.isFetching}
            meetingsQueryData={meetingsQuery.data}
            periods={periods}
            onAddAgenda={handleAddAgenda}
            onRequestAgenda={handleRequestAgenda}
          />
        </div>
      </PageContainer>
      {reserveModal}
      {agendaModal}
    </>
  );
};

export default HomePage;
