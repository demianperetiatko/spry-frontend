import React from 'react';
import styles from './Label.module.scss';
import classNames from 'classnames';

interface LabelProps {
  text?: string;
  size?: 'small' | 'medium' | 'large';
}

const Label: React.FC<LabelProps> = ({ text, size = 'medium' }) => {
  if (!text) return null;

  return (
    <span className={classNames(styles.label, styles[`label-${size}`])}>
      {text}
    </span>
  );
};

export default Label;
