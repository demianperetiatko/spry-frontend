import React, { useState } from 'react';
import EmailPill from './EmailPill';
import { Input, Button } from 'components/forms';
import validateEmail from 'globals/utils/validateEmail';
import TooltipWrapper from 'components/Tooltip/Tooltip';
import { useContent } from 'globals/hooks/useContent';

type InviteMembersFormProps = {
  onEmailsChange: (isEmailsValid: boolean, emails: string[]) => void;
  invalidEmails?: string[];
};

const InviteMembersForm = ({
  onEmailsChange,
  invalidEmails = [],
}: InviteMembersFormProps) => {
  const [emailsInput, setEmailsInput] = useState<string>('');
  const [parsedEmails, setParsedEmails] = useState<string[]>([]);
  const { getContent } = useContent();

  const parseEmails = () => {
    const newEmails = emailsInput
      .split(/[,\s]+/)
      .map((e) => e.trim())
      .filter(Boolean);
    const uniqueEmails = new Set([...parsedEmails, ...newEmails]);
    const updatedEmails = Array.from(uniqueEmails);
    setParsedEmails(updatedEmails);
    setEmailsInput('');

    onEmailsChange(isEmailsValid(updatedEmails), updatedEmails);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      parseEmails();
    }
  };

  const removeEmail = (email: string) => () => {
    const updatedEmails = parsedEmails.filter((e) => e !== email);
    setParsedEmails(updatedEmails);

    onEmailsChange(isEmailsValid(updatedEmails), updatedEmails);
  };
  const isEmailValid = (email: string): boolean => {
    return validateEmail(email) && !invalidEmails.includes(email);
  };
  const isEmailsValid = (emails: string[]): boolean => {
    return emails.every((e) => isEmailValid(e)) && emails.length > 0;
  };

  return (
    <>
      <div className="h-auto p-5 border border-neutral-30 rounded-lg flex flex-col box-border">
        <div className="flex flex-row gap-3 items-center">
          <Input
            value={emailsInput}
            onChange={(e) => setEmailsInput(e.target.value)}
            size="medium"
            onKeyDown={handleKeyDown}
            placeholder={getContent(
              'settings.members.inviteDialog.form.placeholder',
            )}
            autoFocus
          />
          <TooltipWrapper
            overlay={getContent('settings.members.inviteDialog.form.tooltip')}
            disabled={!!emailsInput}
          >
            <Button disabled={!emailsInput} onClick={parseEmails}>
              {getContent('settings.members.inviteDialog.form.addBtn')}
            </Button>
          </TooltipWrapper>
        </div>
        {parsedEmails.length === 0 ? (
          <p className="text-neutral-60 mt-5 mb-0 t-body2">
            {getContent('settings.members.inviteDialog.form.helperText')}
          </p>
        ) : (
          <div className="flex flex-row flex-wrap gap-2 mt-4">
            {parsedEmails.map((email, index) => (
              <EmailPill
                key={index}
                email={email}
                isValid={isEmailValid(email)}
                removeEmail={removeEmail(email)}
                className="max-w-full"
                invalidEmails={invalidEmails}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default InviteMembersForm;
