import React, { useState } from 'react';
import { Dialog } from 'components';
import { Button } from 'components/ui/button';
import Editor from 'components/forms/Input/Editor/Editor';
import MeetingSlot from '../../MeetingSlot/MeetingSlot';
import { Member } from 'globals/types/Member';
import { Label } from 'components/forms';
import { useContent } from 'globals/hooks';
import { usePromiseModal } from '@prezly/react-promise-modal';

import { logEventObject } from 'globals/utils/amplitude';
import { AMPLITUDE_EVENTS } from 'globals/constants/amplitudeEvents';

export type AgendaModalValues = {
  agendaContent: string;
};

type AgendaModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: AgendaModalValues) => void;
  meetingName: string;
  meetingDate: string;
  startTime: string;
  endTime: string;
  members?: Member[];
  organizer?: Member;
};

export const AgendaModal = ({
  isOpen,
  onClose,
  onSubmit,
  meetingName,
  meetingDate,
  startTime,
  endTime,
  members = [],
  organizer,
}: AgendaModalProps) => {
  const { getContent } = useContent();
  const [agendaContent, setAgendaContent] = useState('');

  const handleSubmit = () => {
    if (!agendaContent.trim()) {
      return;
    }

    onSubmit({ agendaContent });
  };

  const dialogButtons = (
    <div className="flex justify-end items-center gap-3">
      <Button variant="secondary" onClick={onClose}>
        {getContent('common.form.actions.cancel')}
      </Button>
      <Button
        variant="primary"
        onClick={handleSubmit}
        disabled={!agendaContent.trim()}
      >
        {getContent('home.agenda.modalAddBtn')}
      </Button>
    </div>
  );

  return (
    <Dialog
      isOpen={isOpen}
      onDismiss={onClose}
      title={getContent('home.agenda.modalAddTitle')}
      dialogActions={dialogButtons}
      width="560px"
      contentClassName="pt-2 pb-6"
    >
      <div className="flex flex-col">
        <MeetingSlot
          name={meetingName}
          date={meetingDate}
          startTime={startTime}
          endTime={endTime}
          members={members}
          organizer={organizer}
          className="bg-neutral-15 mb-5"
        />

        <Label
          text={getContent('home.agenda.modalEditorLabel')}
          className="mb-2"
        />
        <Editor
          value={agendaContent}
          onChange={setAgendaContent}
          placeholder=""
          minHeight={135}
          maxHeight={135}
        />
      </div>
    </Dialog>
  );
};

export const useAgendaModal = () => {
  return usePromiseModal<
    AgendaModalValues,
    {
      meetingName: string;
      meetingDate: string;
      startTime: string;
      endTime: string;
      members?: Member[];
      organizer?: Member;
    }
  >(
    ({
      show,
      onDismiss,
      onSubmit,
      meetingName,
      meetingDate,
      startTime,
      endTime,
      members,
      organizer,
    }) => {
      const onCloseHandler = () => {
        logEventObject(
          AMPLITUDE_EVENTS.AGENDA_READINESS_ADD_AGENDA_ACTION_CANCELLED,
        );

        onDismiss();
      };

      return (
        <AgendaModal
          isOpen={show}
          onClose={onCloseHandler}
          onSubmit={(values) => {
            logEventObject(
              AMPLITUDE_EVENTS.AGENDA_READINESS_ADD_AGENDA_ACTION_ADDED,
            );

            onSubmit(values);
          }}
          meetingName={meetingName}
          meetingDate={meetingDate}
          startTime={startTime}
          endTime={endTime}
          members={members}
          organizer={organizer}
        />
      );
    },
  );
};

export default AgendaModal;
