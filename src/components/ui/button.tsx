import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from 'globals/utils/cn';
import { Icon } from 'components/forms';
import LoadingRipples from 'assets/images/loadingRipples.svg?react';

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap border-0 font-medium cursor-pointer gap-[6px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        primary:
          'bg-yellow-50 text-neutral-80 hover:bg-yellow-55 disabled:bg-neutral-20 disabled:text-neutral-50',
        secondary:
          'bg-neutral-25 text-neutral-80 hover:bg-neutral-30 disabled:bg-neutral-20 disabled:text-neutral-50',
        tertiary:
          'bg-transparent text-neutral-70 hover:bg-neutral-25 disabled:bg-transparent disabled:text-neutral-50',
        dark: 'bg-neutral-80 text-neutral-15 hover:bg-neutral-70 disabled:bg-neutral-20 disabled:text-neutral-50',
        unstyled: 'bg-transparent text-inherit',
      },
      size: {
        small: 'h-6 px-2 py-1 rounded-sm text-xs',
        medium: 'h-8 px-3 py-2 rounded-md text-sm',
        large: 'h-10 px-4 py-3 rounded-lg text-sm',
        unstyled: 'p-0 h-auto',
      },
      isIconOnly: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      { size: 'small', isIconOnly: true, className: 'p-1' },
      { size: 'medium', isIconOnly: true, className: 'p-2' },
      { size: 'large', isIconOnly: true, className: 'p-3' },
    ],
    defaultVariants: {
      variant: 'primary',
      size: 'medium',
      isIconOnly: false,
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    Omit<VariantProps<typeof buttonVariants>, 'isIconOnly'> {
  asChild?: boolean;
  icon?: string;
  isLoading?: boolean;
  loadingText?: string;
}

const getIconSize = (buttonSize: string): number => {
  return buttonSize === 'small' ? 16 : 18;
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      icon,
      isLoading,
      loadingText = 'Loading...',
      children,
      ...props
    },
    ref,
  ) => {
    const isIconOnly = !children;
    const content =
      typeof children === 'string' ? (
        <span>{children}</span>
      ) : (
        children
      );

    if (asChild) {
      return (
        <Slot
          className={cn(
            buttonVariants({ variant, size, isIconOnly, className }),
          )}
          ref={ref}
          {...props}
        >
          {children}
        </Slot>
      );
    }

    return (
      <button
        className={cn(buttonVariants({ variant, size, isIconOnly, className }))}
        ref={ref}
        {...props}
      >
        {isLoading ? (
          <>
            <LoadingRipples className="h-5 w-5" />
            <span>{loadingText}</span>
          </>
        ) : (
          <>
            {icon && <Icon name={icon} size={getIconSize(size || 'medium')} />}
            {content}
          </>
        )}
      </button>
    );
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
