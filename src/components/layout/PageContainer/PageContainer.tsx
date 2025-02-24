import styles from './PageContainer.module.scss';
import React from 'react';

const PageContainer: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return <div className={styles.pageContainer}>{children}</div>;
};

export default PageContainer;
