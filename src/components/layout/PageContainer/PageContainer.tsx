import classNames from 'classnames';
import styles from './PageContainer.module.scss';
import React from 'react';

const PageContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={classNames(styles.pageContainer, className)}>
      {children}
    </div>
  );
};

export default PageContainer;
