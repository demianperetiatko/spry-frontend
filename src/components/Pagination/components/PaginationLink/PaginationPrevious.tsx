import React from 'react';
import { RiArrowLeftSLine } from '@remixicon/react';
import { cn } from 'globals/utils/cn';
import { PaginationLink, type PaginationLinkProps } from './PaginationLink';

export const PaginationPrevious = ({
  className,
  disabled = false,
  ...props
}: PaginationLinkProps) => {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      disabled={disabled}
      className={cn('gap-1 px-2.5', className)}
      {...props}
    >
      <RiArrowLeftSLine />
      <span className="hidden">Previous</span>
    </PaginationLink>
  );
};
