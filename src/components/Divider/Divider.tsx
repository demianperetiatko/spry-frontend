import React from 'react';
import styles from './Divider.module.scss';
import classNames from 'classnames';

type DividerProps = {
  className?: string;
};

const Divider = ({ className }: DividerProps) => {
  return <hr className={classNames(styles.divider, className)} />;
};

export default Divider;
