import React from 'react';
import { cn } from 'globals/utils/cn';

export type PaginationLinkProps = {
  isActive?: boolean;
  size?: 'icon' | 'default';
  disabled?: boolean;
} & React.ComponentProps<'a'>;

export const PaginationLink = ({
  className,
  isActive,
  size = 'icon',
  disabled = false,
  children,
  ...props
}: PaginationLinkProps) => {
  return (
    <a
      aria-current={isActive ? 'page' : undefined}
      data-slot="pagination-link"
      data-active={isActive}
      className={cn(
        'inline-flex items-center justify-center rounded-md font-medium text-sm transition-all no-underline cursor-pointer border border-transparent outline-none select-none focus-visible:outline-2 focus-visible:outline-blue-500 focus-visible:outline-offset-2',
        size === 'icon'
          ? 'h-9 w-9 p-0 min-w-9 min-h-9'
          : 'h-10 px-4 py-2 min-w-10 min-h-10 gap-1',
        isActive
          ? 'border-neutral-35 bg-neutral-0 text-neutral-80! font-semibold hover:bg-neutral-10 hover:border-neutral-40 active:bg-neutral-20'
          : 'bg-transparent text-neutral-60! border-transparent hover:bg-neutral-20 hover:text-neutral-80! hover:border-neutral-30 active:bg-neutral-30',
        disabled && 'opacity-50 cursor-not-allowed text-neutral-40! pointer-events-none',
        className,
      )}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      {...props}
    >
      {children}
    </a>
  );
};
