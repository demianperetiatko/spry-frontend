import Dialog from 'components/Dialog/Dialog';
import { InviteMembersForm } from 'components/features';
import Button from 'components/forms/Button/Button';
import TooltipWrapper from 'components/Tooltip/Tooltip';
import React, { useState } from 'react';

type InviteMembersDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onSend: (emails: string[]) => void;
};

export default function InviteMembersDialog({
  isOpen,
  onClose,
  onSend,
}: InviteMembersDialogProps) {
  const [emails, setEmails] = useState<string[]>([]);
  const [isValid, setIsValid] = useState<boolean>(false);

  const onEmailsChange = (isValid, emails: string[]) => {
    setIsValid(isValid);
    setEmails(emails);
  };

  const dialogButtons = (
    <>
      <Button type="secondary" onClick={onClose}>
        Cancel
      </Button>
      <TooltipWrapper
        overlay="Please add valid emails to send invitations"
        disabled={isValid}
      >
        <Button
          type="primary"
          onClick={() => onSend(emails)}
          disabled={!isValid}
        >
          Send Invitations
        </Button>
      </TooltipWrapper>
    </>
  );

  return (
    <Dialog
      isOpen={isOpen}
      width="570px"
      title="Invite Members"
      onClose={onClose}
      dialogActions={dialogButtons}
    >
      <InviteMembersForm onEmailsChange={onEmailsChange} />
    </Dialog>
  );
}
