import React from 'react';
import { cn } from 'globals/utils/cn';

export const PaginationBase = ({
  className,
  ...props
}: React.ComponentProps<'nav'>) => {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn('mx-auto flex w-full justify-center py-4', className)}
      {...props}
    />
  );
};

PaginationBase.displayName = 'Pagination';
