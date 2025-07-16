import React from 'react';
import styles from './NoItemsCallout.module.scss';
import { Button } from 'components/forms';
import { RiArrowRightLine } from '@remixicon/react';
import classNames from 'classnames';

type NoItemsCalloutProps = {
  title?: string;
  message?: string;
  button?: {
    text: string;
    onClick: () => void;
  };
  className?: string;
};

const NoItemsCallout = ({
  title,
  message,
  button,
  className,
}: NoItemsCalloutProps) => {
  return (
    <div className={classNames(styles.container, className)}>
      {title && <div className={styles.title}>{title}</div>}
      {message && <div className={styles.message}>{message}</div>}
      {button && (
        <Button variant="secondary" onClick={button.onClick}>
          {button.text}
          <RiArrowRightLine size={18} />
        </Button>
      )}
    </div>
  );
};

export default NoItemsCallout;
