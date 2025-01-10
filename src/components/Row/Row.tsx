import React, { ReactNode } from 'react';
import styles from './Row.module.scss';

interface RowProps {
  children: ReactNode;
  gap?: number;
}

const Row: React.FC<RowProps> = ({ children, gap = 16 }) => {
  return (
    <div className={styles.row} style={{ gap }}>
      {children}
    </div>
  );
};

export default Row;
