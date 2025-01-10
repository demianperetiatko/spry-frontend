import React from 'react';
import styles from './Divider.module.scss';
import classNames from 'classnames';

type DividerProps = {
  className?: string;
  m?: string | number | (string | number)[];
  w?: string | number;
};

const Divider: React.FC<DividerProps> = ({ className, m, w }) => {
  const style = {
    ...(m !== undefined && {
      margin: Array.isArray(m)
        ? m
            .map((value) => (typeof value === 'number' ? `${value}px` : value))
            .join(' ')
        : typeof m === 'number'
          ? `${m}px`
          : m,
    }),
    width: typeof w === 'number' ? `${w}px` : w || 'auto',
  };

  return <hr className={classNames(styles.divider, className)} style={style} />;
};

export default Divider;
