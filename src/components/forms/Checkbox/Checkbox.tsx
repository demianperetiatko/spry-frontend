import React, { forwardRef } from 'react';
import classNames from 'classnames';
import { RiCheckboxBlankLine, RiCheckboxFill } from '@remixicon/react';
import styles from './Checkbox.module.scss';

type CheckboxProps = {
  label?: string;
  value: boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
};

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, value, onChange, className, ...rest }, ref) => {
    return (
      <label className={classNames(styles.container, className)}>
        <input
          type="checkbox"
          checked={value}
          onChange={onChange}
          className={styles.checkboxInput}
          ref={ref}
          {...rest}
        />
        <div className={styles.checkboxIcon}>
          {value ? (
            <RiCheckboxFill size={20} />
          ) : (
            <RiCheckboxBlankLine size={20} />
          )}
        </div>
        {label && <span className={styles.checkboxLabel}>{label}</span>}
      </label>
    );
  },
);

export default Checkbox;
