import styles from './PageContainer.module.scss';
import React from 'react';

const PageContainer: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  return (
    <div className={`${styles.pageContainer} ${className}`}>{children}</div>
  );
};

export default PageContainer;
