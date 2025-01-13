import React from 'react';
import styles from './Label.module.scss';
import classNames from 'classnames';

type LabelProps = {
  text?: string;
  size?: 'small' | 'medium' | 'large';
};

const Label = ({ text, size = 'medium' }: LabelProps): JSX.Element | null => {
  if (!text) return null;

  return <span className={classNames(styles.label, styles[size])}>{text}</span>;
};

export default Label;
