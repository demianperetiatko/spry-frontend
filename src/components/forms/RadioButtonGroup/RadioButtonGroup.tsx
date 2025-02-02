import React, { forwardRef } from 'react';
import RadioButton from './RadioButton';

type RadioButtonOption = {
  label?: string;
  value: string;
  children?: React.ReactNode;
};

type RadioButtonGroupProps = {
  name?: string;
  options?: RadioButtonOption[];
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
} & React.HTMLAttributes<HTMLInputElement>;

const RadioButtonGroup = forwardRef<HTMLInputElement, RadioButtonGroupProps>(
  ({ name, options, value, onChange, ...rest }, ref) => {
    return (
      <div ref={ref} role="radiogroup" tabIndex={0}>
        {options?.map((option) => (
          <RadioButton
            key={option.value}
            label={option.label}
            name={name}
            value={option.value}
            checked={option.value === value}
            onChange={onChange}
            {...rest}
          >
            {option.children}
          </RadioButton>
        ))}
      </div>
    );
  },
);

export default RadioButtonGroup;
