import classNames from 'classnames';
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
    <div
      className={classNames(
        'flex justify-between items-center px-6 py-5 border-b border-neutral-30',
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <h3 className="m-0">{title}</h3>
        {children}
      </div>
      {actions && <div className="flex items-center gap-4">{actions}</div>}
    </div>
  );
};

export default PageHeader;
