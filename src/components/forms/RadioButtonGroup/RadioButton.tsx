import React, { forwardRef } from 'react';
import styles from './RadioButton.module.scss';
import classNames from 'classnames';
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
      <label className={classNames(styles.radioLabel, className)}>
        <div className={styles.radioContainer}>
          <input
            type="radio"
            className={styles.radioInput}
            name={name}
            value={value}
            checked={checked}
            onChange={onChange}
            ref={ref}
            {...rest}
          />
          {checked ? (
            <RiRadioButtonLine className={styles.radioIcon} size={20} />
          ) : (
            <RiCheckboxBlankCircleLine className={styles.radioIcon} size={20} />
          )}
        </div>
        {label && <span className={styles.radioText}>{label}</span>}
        {children}
      </label>
    );
  },
);

export default RadioButton;
