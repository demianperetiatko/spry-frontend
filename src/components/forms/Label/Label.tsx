import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'globals/utils/cn';

const labelVariants = cva('text-neutral-60 font-medium mb-1 inline-block', {
  variants: {
    size: {
      medium: 't-helper',
      large: 't-body2',
    },
  },
  defaultVariants: {
    size: 'medium',
  },
});

type LabelProps = {
  text?: React.ReactNode;
  className?: string;
} & VariantProps<typeof labelVariants> &
  React.LabelHTMLAttributes<HTMLLabelElement>;

const Label = ({
  text,
  size,
  className,
  ...props
}: LabelProps): JSX.Element | null => {
  if (!text) return null;

  return (
    <label className={cn(labelVariants({ size }), className)} {...props}>
      {text}
    </label>
  );
};

export default Label;
