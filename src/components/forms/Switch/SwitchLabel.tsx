import React from 'react';
import classNames from 'classnames';
import styles from './SwitchLabel.module.scss';

type SwitchLabelProps = {
  text?: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
};

const SwitchLabel: React.FC<SwitchLabelProps> = ({
  text,
  size = 'small',
  className,
}) => {
  if (!text) return null;

  return (
    <span className={classNames(styles.label, styles[size], className)}>
      {text}
    </span>
  );
};

export default SwitchLabel;
