import React, { forwardRef } from 'react';
import { cn } from 'globals/utils/cn';
import { RiCheckboxBlankLine, RiCheckboxFill } from '@remixicon/react';

type HTMLCheckboxProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'value' | 'onChange'
>;

type CheckboxProps = HTMLCheckboxProps & {
  label?: string;
  value: boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
};

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, value, onChange, className, ...rest }, ref) => {
    return (
      <label
        className={cn('flex items-center cursor-pointer t-body2', className)}
      >
        <input
          type="checkbox"
          checked={value}
          onChange={onChange}
          className="peer sr-only"
          ref={ref}
          {...rest}
        />
        <div className="w-5 h-5 flex items-center justify-center text-neutral-40 transition-colors peer-hover:text-neutral-50 peer-checked:text-neutral-70 peer-checked:peer-hover:text-neutral-80">
          {value ? (
            <RiCheckboxFill size={20} />
          ) : (
            <RiCheckboxBlankLine size={20} />
          )}
        </div>
        {label && <span className="ml-1.5 mb-0 font-normal">{label}</span>}
      </label>
    );
  },
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;
