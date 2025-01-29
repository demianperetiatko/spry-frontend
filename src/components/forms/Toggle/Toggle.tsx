import React, { forwardRef } from 'react';
import classNames from 'classnames';
import styles from './Toggle.module.scss';

type ToggleProps = {
  label: string;
  name?: string;
  checked?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  direction?: 'left' | 'right';
} & React.InputHTMLAttributes<HTMLInputElement>;

const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  ({ label, name, checked, onChange, className, direction, ...rest }, ref) => {
    return (
      <label
        className={classNames(styles.toggleLabel, className, {
          [styles[`align-${direction || 'right'}`]]: direction,
        })}
      >
        <div className={styles.toggleContainer}>
          <input
            type="checkbox"
            className={styles.toggleInput}
            name={name}
            checked={checked}
            onChange={onChange}
            ref={ref}
            {...rest}
          />
          <span className={styles.toggleSlider}></span>
        </div>
        <span>{label}</span>
      </label>
    );
  },
);

export default Toggle;
