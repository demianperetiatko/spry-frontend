import React, { forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'globals/utils/cn';
import { Textarea as BaseTextarea } from 'components/ui/textarea';

const textareaContainerVariants = cva(
  'relative w-full border border-neutral-40 rounded-[6px] transition-colors',
  {
    variants: {
      size: {
        medium: 'py-2 px-3',
        large: 'py-3 px-3.5',
      },
      isError: {
        true: 'border-red-60!',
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

type HTMLTextareaProps = Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  'size'
>;

type TextareaProps = HTMLTextareaProps &
  VariantProps<typeof textareaContainerVariants> & {
    containerClassName?: string;
  };

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      value,
      onChange,
      placeholder,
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
          textareaContainerVariants({ size, isError, disabled }),
          containerClassName,
        )}
      >
        <BaseTextarea
          ref={ref}
          className={cn(
            'min-h-26.25',
            size === 'large' && 't-body1',
            className,
          )}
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

Textarea.displayName = 'Textarea';

export default Textarea;
