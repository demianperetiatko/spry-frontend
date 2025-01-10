import React, { ReactNode } from 'react';
import classNames from 'classnames';
import styles from './Box.module.scss';

type BoxProps = {
  m?: string | number | (string | number)[];
  mt?: string | number;
  mr?: string | number;
  mb?: string | number;
  ml?: string | number;
  p?: string | number | (string | number)[];
  w?: string | number;
  h?: string | number;
  border?: boolean;
  className?: string;
  children?: ReactNode;
};

const Box = ({
  m,
  mt,
  mr,
  mb,
  ml,
  p,
  w,
  h,
  border,
  className,
  children,
}: BoxProps) => {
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
    ...(mt !== undefined && {
      marginTop: typeof mt === 'number' ? `${mt}px` : mt,
    }),
    ...(mr !== undefined && {
      marginRight: typeof mr === 'number' ? `${mr}px` : mr,
    }),
    ...(mb !== undefined && {
      marginBottom: typeof mb === 'number' ? `${mb}px` : mb,
    }),
    ...(ml !== undefined && {
      marginLeft: typeof ml === 'number' ? `${ml}px` : ml,
    }),
    ...(p !== undefined && {
      padding: Array.isArray(p)
        ? p
            .map((value) => (typeof value === 'number' ? `${value}px` : value))
            .join(' ')
        : typeof p === 'number'
          ? `${p}px`
          : p,
    }),
    width: typeof w === 'number' ? `${w}px` : w || 'auto',
    height: typeof h === 'number' ? `${h}px` : h || 'auto',
  };

  return (
    <div
      className={classNames(styles.box, className, {
        [styles.withBorder]: border,
      })}
      style={style}
    >
      {children}
    </div>
  );
};

export default Box;
