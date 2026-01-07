import React, { useState } from 'react';
import { Dialog } from 'components';
import Button from 'components/forms/Button/Button/Button';
import Editor from 'components/forms/Input/Editor/Editor';
import MeetingSlot from '../../MeetingSlot/MeetingSlot';
import { Member } from 'globals/types/Member';
import { Label } from 'components/forms';
import { usePromiseModal } from '@prezly/react-promise-modal';

import styles from './AgendaModal.module.scss';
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
  const [agendaContent, setAgendaContent] = useState('');

  const handleSubmit = () => {
    if (!agendaContent.trim()) {
      return;
    }

    onSubmit({ agendaContent });
  };

  const dialogButtons = (
    <div className={styles.buttonGroup}>
      <Button variant="secondary" onClick={onClose}>
        Cancel
      </Button>
      <Button
        variant="primary"
        onClick={handleSubmit}
        disabled={!agendaContent.trim()}
      >
        Add
      </Button>
    </div>
  );

  return (
    <Dialog
      isOpen={isOpen}
      onDismiss={onClose}
      title="Add Agenda"
      dialogActions={dialogButtons}
      width="560px"
      contentClassName={styles.agendaModal}
    >
      <div className={styles.agendaModalContainer}>
        <MeetingSlot
          name={meetingName}
          date={meetingDate}
          startTime={startTime}
          endTime={endTime}
          members={members}
          organizer={organizer}
          className={styles.agendaMeetingSlot}
        />
        <Label text="Agenda" className={styles.editorLabel} />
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
