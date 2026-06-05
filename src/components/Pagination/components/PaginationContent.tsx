import React from 'react';
import { cn } from 'globals/utils/cn';

export const PaginationContent = ({
  className,
  ...props
}: React.ComponentProps<'ul'>) => {
  return (
    <ul
      data-slot="pagination-content"
      className={cn(
        'flex flex-row items-center gap-1 list-none m-0 p-0',
        className,
      )}
      {...props}
    />
  );
};

PaginationContent.displayName = 'PaginationContent';
