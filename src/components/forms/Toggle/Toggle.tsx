import React, { forwardRef } from 'react';
import { cn } from 'globals/utils/cn';

type ToggleProps = {
  label: string;
  name?: string;
  checked?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  direction?: 'left' | 'right';
} & React.InputHTMLAttributes<HTMLInputElement>;

const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  (
    { label, name, checked, onChange, className, direction = 'right', ...rest },
    ref,
  ) => {
    return (
      <label
        className={cn(
          'flex items-center gap-2 cursor-pointer t-body2',
          direction === 'left' ? 'flex-row-reverse' : 'flex-row',
          className,
        )}
      >
        <div className="relative flex">
          <input
            type="checkbox"
            className="peer sr-only"
            name={name}
            checked={checked}
            onChange={onChange}
            ref={ref}
            {...rest}
          />
          <div
            className={cn(
              'relative w-8 h-4.5 bg-neutral-40 rounded-full transition-colors duration-300',
              'peer-hover:bg-neutral-50',
              'peer-checked:bg-neutral-70 peer-checked:peer-hover:bg-neutral-80',
              'after:content-[""] after:absolute after:top-0.75 after:left-0.75 after:bg-neutral-0 after:border after:border-transparent after:rounded-full after:h-3 after:w-3 after:transition-all after:duration-400',
              'peer-checked:after:translate-x-3.5',
            )}
          />
        </div>
        <span>{label}</span>
      </label>
    );
  },
);

Toggle.displayName = 'Toggle';

export default Toggle;
