import React, { ReactNode } from 'react';
import classNames from 'classnames';
type ChartHeaderProps = {
  title?: string | ReactNode;
  actions?: ReactNode;
  className?: string;
};

export const ChartHeader = ({
  title,
  actions,
  className,
}: ChartHeaderProps) => {
  return (
    <div
      className={classNames(
        'flex flex-row justify-between items-center py-2.5 pr-2.5 pl-4 bg-neutral-0 border-b border-neutral-30 rounded-t-lg',
        className,
      )}
    >
      {title && <div className="t-body1 font-medium! mr-3">{title}</div>}
      {actions && (
        <div className="flex flex-row items-center gap-3">{actions}</div>
      )}
    </div>
  );
};
