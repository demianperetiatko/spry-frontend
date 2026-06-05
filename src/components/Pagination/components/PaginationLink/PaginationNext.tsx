import React from 'react';
import { RiArrowRightSLine } from '@remixicon/react';
import { cn } from 'globals/utils/cn';
import { PaginationLink, type PaginationLinkProps } from './PaginationLink';

export const PaginationNext = ({
  className,
  disabled = false,
  ...props
}: PaginationLinkProps) => {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      disabled={disabled}
      className={cn('gap-1 px-2.5', className)}
      {...props}
    >
      <span className="hidden">Next</span>
      <RiArrowRightSLine />
    </PaginationLink>
  );
};
