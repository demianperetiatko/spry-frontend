import React from 'react';
import Label from '../Label/Label';
import { cn } from 'globals/utils/cn';

interface ChildProps {
  isError?: boolean;
  size?: 'medium' | 'large';
}

interface FieldWrapperProps {
  children: React.ReactElement<ChildProps>;
  label?: React.ReactNode;
  helperText?: string;
  errorMessage?: string;
  className?: string;
  errorClassName?: string;
  size?: 'medium' | 'large';
}

const FieldWrapper = ({
  label,
  helperText,
  errorMessage,
  className,
  errorClassName,
  children,
  size,
}: FieldWrapperProps) => {
  return (
    <div className={cn('flex flex-col w-full mb-6', className)}>
      <Label text={label} size={size} />
      {React.cloneElement(children, {
        isError: !!errorMessage,
        size: size,
      })}
      {helperText && (
        <p className="mt-1 mb-0 text-neutral-60 t-helper">{helperText}</p>
      )}
      {errorMessage && (
        <p className={cn('mt-1 mb-0 t-helper text-red-60', errorClassName)}>
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default FieldWrapper;
