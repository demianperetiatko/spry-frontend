import * as React from 'react';
import { cn } from 'globals/utils/cn';

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex w-full bg-transparent border-none outline-none transition-colors',
          'placeholder:text-neutral-50 disabled:cursor-not-allowed disabled:text-neutral-50',
          't-body2',
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = 'Input';

export { Input };
