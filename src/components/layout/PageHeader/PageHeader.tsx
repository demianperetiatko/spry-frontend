import styles from './PageHeader.module.scss';
import React from 'react';

type PageHeaderProps = {
  title: string;
  children?: React.ReactNode;
};

const PageHeader: React.FC<PageHeaderProps> = ({ title, children }) => {
  return (
    <div className={styles.pageHeader}>
      <h2 className={styles.pageTitle}>{title}</h2>
      {children}
    </div>
  );
};

export default PageHeader;
