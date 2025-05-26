import classNames from 'classnames';
import styles from './PageHeader.module.scss';
import React from 'react';

type PageHeaderProps = {
  title: string;
  children?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
};

const PageHeader = ({
  title,
  children,
  actions,
  className,
}: PageHeaderProps) => {
  return (
    <div className={classNames(styles.pageHeader, className)}>
      <div className={styles.headerMain}>
        <h2 className={styles.pageTitle}>{title}</h2>
        {children}
      </div>
      {actions && <div className={styles.headerActions}>{actions}</div>}
    </div>
  );
};

export default PageHeader;
