import React, { FC } from 'react';
import classNames from 'classnames';
import { Icon } from 'components/forms';
import styles from './Input.module.scss';

type InputProps = {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  description?: string;
  disabled?: boolean;
  readOnly?: boolean;
  icon?: string;
  iconPosition?: 'left' | 'right';
  prefix?: React.ReactNode;
  size?: 'medium' | 'large';
  isError?: boolean;
  onClick?: () => void;
  className?: string;
  containerClassName?: string;
  [key: string]: any;
};

const Input: FC<InputProps> = ({
  value,
  onChange,
  placeholder,
  disabled = false,
  readOnly = false,
  icon,
  iconPosition = 'left',
  prefix,
  size = 'medium',
  isError,
  onClick,
  className,
  containerClassName,
  ...rest
}) => {
  const onChangeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  return (
    <div className={styles.fieldContainer}>
      <div
        className={classNames(
          styles.inputContainer,
          styles[size],
          {
            [styles[`withIcon-${iconPosition}`]]: icon,
            [styles.disabled]: disabled,
            [styles.hasError]: isError,
          },
          containerClassName,
        )}
        onClick={!disabled && onClick ? onClick : undefined}
      >
        {icon && <Icon name={icon} size={18} className={styles.icon} />}
        {prefix}
        <input
          className={classNames(styles.input, className)}
          value={value}
          placeholder={placeholder}
          onChange={onChangeValue}
          disabled={disabled}
          readOnly={readOnly}
          {...rest}
        />
      </div>
    </div>
  );
};

export default Input;
