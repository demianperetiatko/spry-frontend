import classNames from 'classnames';
import React from 'react';

const PageContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={classNames('p-6 overflow-x-auto h-full flex-1', className)}>
      {children}
    </div>
  );
};

export default PageContainer;
