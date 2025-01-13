import React from 'react';
import classNames from 'classnames';
import styles from './SwitchLabel.module.scss';

type SwitchLabelProps = {
  text?: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
};

const SwitchLabel = ({
  text,
  size = 'small',
  className,
}: SwitchLabelProps): JSX.Element | null => {
  if (!text) return null;

  return (
    <span className={classNames(styles.label, styles[size], className)}>
      {text}
    </span>
  );
};

export default SwitchLabel;
