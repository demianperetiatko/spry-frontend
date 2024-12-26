import React from 'react';
import styles from './EmailPill.module.scss';
import classNames from 'classnames';
import { RiCloseFill } from '@remixicon/react';
import TooltipWrapper from 'components/Tooltip/Tooltip';

type EmailPillProps = {
  email: string;
  isValid: boolean;
  removeEmail: (v: string) => void;
};

export default function EmailPill({
  email,
  isValid,
  removeEmail,
}: EmailPillProps) {
  const validPill = (
    <div className={classNames(styles.emailPill, !isValid && styles.invalid)}>
      <span className={classNames('t-helper', styles.text)}>{email}</span>
      <button onClick={() => removeEmail(email)} className={styles.closeButton}>
        <RiCloseFill size={16} />
      </button>
    </div>
  );

  const invalidPill = (
    <TooltipWrapper overlay="Email is invalid!">{validPill}</TooltipWrapper>
  );

  return isValid ? validPill : invalidPill;
}
