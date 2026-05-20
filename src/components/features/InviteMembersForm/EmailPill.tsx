import React from 'react';
import classNames from 'classnames';
import TooltipWrapper from 'components/Tooltip/Tooltip';
import Pill from 'components/Pill/Pill';
import validateEmail from 'globals/utils/validateEmail';
import { useContent } from 'globals/hooks/useContent';

type EmailPillProps = {
  email: string;
  isValid: boolean;
  removeEmail: (v: string) => void;
  className?: string;
  invalidEmails?: string[];
};

export default function EmailPill({
  email,
  isValid,
  removeEmail,
  className,
  invalidEmails = [],
}: EmailPillProps) {
  const { getContent } = useContent();

  const getTooltipMessage = () => {
    if (!validateEmail(email)) {
      return getContent(
        'settings.members.inviteDialog.form.emailFormatInvalid',
      );
    }
    if (invalidEmails.includes(email)) {
      return getContent(
        'settings.members.inviteDialog.form.emailAlreadyExists',
      );
    }
    return getContent('settings.members.inviteDialog.form.emailInvalid');
  };

  const validPill = (
    <Pill
      label={email}
      color="default"
      className={classNames(
        'border border-transparent',
        !isValid && 'border-red-60 bg-transparent text-red-80 hover:bg-red-10',
        className,
      )}
      onDelete={() => removeEmail(email)}
    />
  );

  const invalidPill = (
    <TooltipWrapper overlay={getTooltipMessage()}>{validPill}</TooltipWrapper>
  );

  return isValid ? validPill : invalidPill;
}
