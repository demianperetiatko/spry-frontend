import React from 'react';
import { cn } from 'globals/utils/cn';

export const PaginationItem = ({
  className,
  ...props
}: React.ComponentProps<'li'>) => {
  return (
    <li
      data-slot="pagination-item"
      className={cn('flex items-center justify-center m-0 p-0', className)}
      {...props}
    />
  );
};

PaginationItem.displayName = 'PaginationItem';
