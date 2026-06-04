import React from 'react';
import { RiMoreLine } from '@remixicon/react';
import { cn } from 'globals/utils/cn';

export const PaginationEllipsis = ({
  className,
  ...props
}: React.ComponentProps<'span'>) => {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn('flex w-9 h-9 items-center justify-center', className)}
      {...props}
    >
      <RiMoreLine className="w-4 h-4" />
      <span className="sr-only">More pages</span>
    </span>
  );
};

PaginationEllipsis.displayName = 'PaginationEllipsis';
