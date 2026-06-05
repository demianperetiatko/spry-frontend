import React, { forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'globals/utils/cn';
import { Icon } from 'components/forms';
import { Input as BaseInput } from 'components/ui/input';

const inputContainerVariants = cva(
  'relative w-full flex items-center border border-neutral-40 rounded-[6px] transition-colors gap-[2px] px-2',
  {
    variants: {
      size: {
        medium: 'h-8 py-1.5',
        large: 'h-10 p-2',
      },
      isError: {
        true: 'border-red-60',
      },
      disabled: {
        true: 'bg-neutral-15 cursor-not-allowed border-neutral-25',
        false:
          'bg-neutral-0 hover:bg-neutral-15 focus-within:border-neutral-60 focus-within:bg-neutral-0',
      },
    },
    defaultVariants: {
      size: 'medium',
      isError: false,
      disabled: false,
    },
  },
);

type HTMLInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'size' | 'prefix'
>;

type InputProps = HTMLInputProps &
  VariantProps<typeof inputContainerVariants> & {
    icon?: string;
    iconPosition?: 'left' | 'right';
    prefix?: React.ReactNode;
    containerClassName?: string;
  };

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      value,
      onChange,
      placeholder,
      icon,
      iconPosition = 'left',
      prefix,
      size,
      isError,
      className,
      containerClassName,
      disabled,
      ...rest
    },
    ref,
  ) => {
    return (
      <div
        className={cn(
          inputContainerVariants({ size, isError, disabled }),
          iconPosition === 'right' ? 'flex-row-reverse' : 'flex-row',
          containerClassName,
        )}
      >
        {icon && (
          <Icon name={icon} size={18} className="text-neutral-50 shrink-0" />
        )}
        {prefix && (
          <span
            className={cn(
              't-body2 shrink-0',
              disabled ? 'text-neutral-40' : 'text-neutral-60',
            )}
          >
            {prefix}
          </span>
        )}
        <BaseInput
          ref={ref}
          className={cn(size === 'large' && 't-body1', className)}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          disabled={disabled}
          {...rest}
        />
      </div>
    );
  },
);

Input.displayName = 'Input';

export default Input;
