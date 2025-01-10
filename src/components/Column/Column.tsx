import React, { ReactNode } from 'react';
import styles from './Column.module.scss';

type ColumnProps = {
  children: ReactNode;
  gap?: number;
};

const Column: React.FC<ColumnProps> = ({ children, gap = 16 }) => {
  return (
    <div className={styles.column} style={{ gap }}>
      {children}
    </div>
  );
};

export default Column;
