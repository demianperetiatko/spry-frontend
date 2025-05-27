import React, { forwardRef } from 'react';
import classNames from 'classnames';
import styles from './Checkbox.module.scss';

type CheckboxProps = {
  label?: string;
  value: boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
};

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, value, onChange, className, ...rest }, ref) => (
    <label className={classNames(styles.container, className)}>
      <input
        type="checkbox"
        checked={value}
        onChange={onChange}
        className={styles.checkbox}
        ref={ref}
        {...rest}
      />
      <span className={styles.checkboxLabel}>{label}</span>
    </label>
  ),
);

export default Checkbox;
