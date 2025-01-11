import React from 'react';
import classNames from 'classnames';
import styles from './Checkbox.module.scss';
import SwitchLabel from './SwitchLabel';

type CheckboxProps = {
  label?: string;
  value: boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
};

const Checkbox: React.FC<CheckboxProps> = ({
  label,
  value,
  onChange,
  className,
}) => (
  <div className={classNames(styles.container, className)}>
    <input
      type="checkbox"
      checked={value}
      onChange={onChange}
      className={styles.checkbox}
    />
    <SwitchLabel text={label} />
  </div>
);

export default Checkbox;
