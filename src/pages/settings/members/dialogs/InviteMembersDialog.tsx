import React, { useState } from 'react';
import { Dialog } from 'components';
import { InviteMembersForm } from 'components/features';
import { Button } from 'components/forms';
import { Tooltip as TooltipWrapper } from 'components';
import { usePromiseModal } from '@prezly/react-promise-modal';
import { useMembers } from 'globals/hooks/useMembers';
import { toast } from 'react-toastify';
import { logEvent } from 'globals/utils/amplitude';
import { AMPLITUDE_EVENT_NAMES } from 'globals/constants/amplitudeEvents';
import { useContent } from 'globals/hooks/useContent';

type InviteMembersDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onSend: (emails: string[]) => void;
};

export function InviteMembersDialog({
  isOpen,
  onClose,
  onSend,
}: InviteMembersDialogProps) {
  const [emails, setEmails] = useState<string[]>([]);
  const [isValid, setIsValid] = useState<boolean>(false);
  const [invalidEmails, setInvalidEmails] = useState<string[]>([]);
  const { inviteMembers } = useMembers();
  const { getContent } = useContent();

  const onEmailsChange = (isValid: boolean, emails: string[]) => {
    setIsValid(isValid);
    setEmails(emails);
    setInvalidEmails((prev) =>
      prev.filter((invalidEmail) => emails.includes(invalidEmail)),
    );
  };

  const handleSendInvitations = () => {
    inviteMembers
      .mutateAsync({ emails })
      .then(() => {
        logEvent(AMPLITUDE_EVENT_NAMES.SETTINGS_INVITE_REQUEST_SENT, {
          'Users Number': emails?.length,
        });
        setInvalidEmails([]);
        onSend(emails);
      })
      .catch((error) => {
        const errorDetail = error?.response?.data?.detail;
        if (errorDetail?.existing_emails) {
          setInvalidEmails(errorDetail.existing_emails);
          setIsValid(false);
        } else {
          toast.error(error.message);
        }
      });
  };

  const dialogButtons = (
    <>
      <Button variant="secondary" onClick={onClose}>
        {getContent('settings.members.inviteDialog.cancelBtn')}
      </Button>
      <TooltipWrapper
        overlay={getContent('settings.members.inviteDialog.tooltip')}
        disabled={isValid}
      >
        <Button
          variant="primary"
          onClick={handleSendInvitations}
          disabled={!isValid}
        >
          {getContent('settings.members.inviteDialog.sendBtn')}
        </Button>
      </TooltipWrapper>
    </>
  );

  return (
    <Dialog
      isOpen={isOpen}
      width="570px"
      title={getContent('settings.members.inviteDialog.title')}
      onDismiss={onClose}
      contentClassName="pt-0"
      dialogActions={dialogButtons}
    >
      <InviteMembersForm
        onEmailsChange={onEmailsChange}
        invalidEmails={invalidEmails}
      />
    </Dialog>
  );
}

// use modal as a hook (returns a promise)
export const useInviteMembersDialog = () => {
  return usePromiseModal<string[]>(({ show, onSubmit, onDismiss }) => (
    <InviteMembersDialog
      isOpen={show}
      onClose={onDismiss}
      onSend={(emails) => {
        onSubmit(emails);
      }}
    />
  ));
};
