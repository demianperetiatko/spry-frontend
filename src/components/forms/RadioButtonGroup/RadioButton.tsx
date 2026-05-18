import React, { forwardRef } from 'react';
import { cn } from 'globals/utils/cn';
import { RiRadioButtonLine, RiCheckboxBlankCircleLine } from '@remixicon/react';

type RadioButtonProps = {
  label?: string;
  name?: string;
  value?: string;
  checked?: boolean;
  children?: React.ReactNode;
  className?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
} & React.InputHTMLAttributes<HTMLInputElement>;

const RadioButton = forwardRef<HTMLInputElement, RadioButtonProps>(
  (
    { label, name, value, checked, children, className, onChange, ...rest },
    ref,
  ) => {
    return (
      <label className={cn('flex items-center cursor-pointer', className)}>
        <div className="flex items-center">
          <input
            type="radio"
            className="peer sr-only"
            name={name}
            value={value}
            checked={checked}
            onChange={onChange}
            ref={ref}
            {...rest}
          />
          <div className="w-5 h-5 flex items-center justify-center text-neutral-40 transition-colors peer-hover:text-neutral-50 peer-checked:text-neutral-70 peer-checked:peer-hover:text-neutral-80">
            {checked ? (
              <RiRadioButtonLine size={20} />
            ) : (
              <RiCheckboxBlankCircleLine size={20} />
            )}
          </div>
        </div>
        {label && <span className="ml-2">{label}</span>}
        {children}
      </label>
    );
  },
);

RadioButton.displayName = 'RadioButton';

export default RadioButton;
