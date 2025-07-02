import React from 'react';
import styles from './EmailPill.module.scss';
import classNames from 'classnames';
import TooltipWrapper from 'components/Tooltip/Tooltip';
import Pill from 'components/Pill/Pill';
import validateEmail from 'globals/utils/validateEmail';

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
  const getTooltipMessage = () => {
    if (!validateEmail(email)) {
      return 'Email format is invalid!';
    }
    if (invalidEmails.includes(email)) {
      return 'Email already exist either in your organization or in another organization!';
    }
    return 'Email is invalid!';
  };

  const validPill = (
    <Pill
      label={email}
      color="default"
      className={classNames(
        styles.emailPill,
        !isValid && styles.invalid,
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
