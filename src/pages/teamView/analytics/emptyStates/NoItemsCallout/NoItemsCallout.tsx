import React from 'react';
import styles from './NoItemsCallout.module.scss';
import { Button } from 'components/forms';
import { RiArrowRightLine } from '@remixicon/react';

type NoItemsCalloutProps = {
  title?: string;
  message?: string;
  button?: {
    text: string;
    onClick: () => void;
  };
};

const NoItemsCallout = ({ title, message, button }: NoItemsCalloutProps) => {
  return (
    <div className={styles.container}>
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
