import React, { useEffect, useMemo } from 'react';
import { addWeeks, endOfWeek, startOfWeek } from 'date-fns';
import { toast } from 'react-toastify';
import { PageContainer, PageHeader, Tooltip } from 'components';
import { HomeInsightsWidget } from './widgets/HomeInsightsWidget';
import { HomeDeepWorkWidget } from './widgets/HomeDeepWorkWidget';
import { HomeAgendaWidget } from './widgets/HomeAgendaWidget';
import { Button } from 'components/ui/button';
import { useHome } from 'globals/hooks/useHome';
import { useReserveModal } from 'pages/home/dialogs/ReserveModal/ReserveModal';
import { useAgendaModal } from 'pages/home/dialogs/AgendaModal/AgendaModal';
import { useNavigate } from 'react-router-dom';
import { useProfile, useContent } from 'globals/hooks';
import { Meeting } from 'globals/services/homeService';
import { useUpdatingToastSequentially } from 'globals/hooks/useUpdatingToastSequentially';
import { logEvent, logEventObject } from 'globals/utils/amplitude';
import {
  AMPLITUDE_EVENT_NAMES,
  AMPLITUDE_EVENTS,
} from 'globals/constants/amplitudeEvents';
import InsightsPanel from 'components/layout/InsightsPanel/InsightsPanel';
import InsightsButton from 'components/features/InsightsButton/InsightsButton';
import useIsWide from 'globals/hooks/useIsWide';

const HomePage = () => {
  const { getContent } = useContent();
  const navigate = useNavigate();
  const { profile } = useProfile();

  const periods = useMemo(
    () => [
      {
        label: getContent('home.periods.thisWeek'),
        startDate: startOfWeek(new Date(), { weekStartsOn: 1 }),
        endDate: endOfWeek(new Date(), { weekStartsOn: 1 }),
      },
      {
        label: getContent('home.periods.nextWeek'),
        startDate: startOfWeek(addWeeks(new Date(), 1), { weekStartsOn: 1 }),
        endDate: endOfWeek(addWeeks(new Date(), 1), { weekStartsOn: 1 }),
      },
    ],
    [getContent],
  );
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
          toast.success(getContent('home.deepWork.reserveSuccess'));
        })
        .catch(() => {
          toast.error(getContent('home.deepWork.reserveError'));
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
          toast.success(getContent('home.agenda.addAgendaSuccess'));
        })
        .catch(() => {
          toast.error(getContent('home.agenda.addAgendaError'));
        });
    }
  };

  const handleRequestAgenda = (meetingId: number) => {
    logEvent(AMPLITUDE_EVENT_NAMES.AGENDA_READINESS_REQUEST_AGENDA_CLICKED);

    requestAgendaQuery.mutateAsync(meetingId, {
      onSuccess: () => {
        toast.success(getContent('home.agenda.requestAgendaSuccess'));
      },
      onError: () => {
        toast.error(getContent('home.agenda.requestAgendaError'));
      },
    });
  };

  const onMoreClickHandler = () => {
    logEventObject(AMPLITUDE_EVENTS.ANALYTICS_OPENED_HOMEPAGE_MEMBERS);

    navigate('/personal-analytics');
  };

  const isWide = useIsWide(1350);

  return (
    <>
      <PageHeader
        title={`${getContent('home.title.welcome')} ${profile?.name}`}
        actions={
          <div className="flex items-center gap-2 mr-2">
            {!isWide && <InsightsButton />}
            <Tooltip overlay={getContent('home.header.refresh')}>
              <Button
                variant="tertiary"
                onClick={handleRefresh}
                icon="RiLoopRightLine"
                aria-label={getContent('home.header.refresh')}
                disabled={isFetching}
              />
            </Tooltip>
          </div>
        }
      />
      <PageContainer>
        <div className="flex flex-row gap-6 items-start justify-center p-6 min-h-full">
          <div className="w-container flex flex-col gap-6 flex-shrink-0">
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
          {isWide && <InsightsPanel forHome />}
        </div>
      </PageContainer>
      {/* Narrow-screen overlay (rendered outside PageContainer so it covers full viewport) */}
      {!isWide && <InsightsPanel forHome />}
      {reserveModal}
      {agendaModal}
    </>
  );
};

export default HomePage;
