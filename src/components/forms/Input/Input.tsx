import React, { FC } from 'react';
import classNames from 'classnames';
import { Icon, Label } from 'components/forms';
import styles from './Input.module.scss';

interface InputProps {
  label?: string;
  value: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  description?: string;
  disabled?: boolean;
  readOnly?: boolean;
  icon?: string;
  iconPosition?: 'left' | 'right';
  size?: 'medium' | 'large';
  errorMessage?: string;
  onClick?: () => void;
  [key: string]: any;
}

const Input: FC<InputProps> = ({
  label,
  value,
  onChange,
  placeholder,
  description,
  disabled = false,
  readOnly = false,
  icon,
  iconPosition = 'left',
  size = 'medium',
  errorMessage,
  onClick,
  ...rest
}) => {
  const onChangeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  return (
    <div className={styles['field-container']}>
      {label && (
        <Label
          text={label}
          size={size}
          className={classNames(styles.label, styles[`label-${size}`])}
        />
      )}
      <div
        className={classNames(
          styles['input-container'],
          styles[`input-container-withIcon-${iconPosition}`],
        )}
        onClick={!disabled && onClick ? onClick : undefined}
      >
        <input
          className={classNames(styles.input, styles[`input-${size}`], {
            [styles['input-disabled']]: disabled,
            [styles['input-readonly']]: readOnly,
            [styles['input-error']]: errorMessage,
            't-body2': size === 'medium',
            't-body1': size === 'large',
          })}
          value={value}
          placeholder={placeholder}
          onChange={onChangeValue}
          disabled={disabled}
          readOnly={readOnly}
          {...rest}
        />
        {icon && (
          <Icon
            name={icon}
            size={18}
            className={classNames(
              styles['icon-container'],
              styles[`icon-container-${iconPosition}`],
            )}
          />
        )}
      </div>
      {description && (
        <p className={classNames(styles.helperText, 't-helper')}>
          {description}
        </p>
      )}
      {errorMessage && (
        <p className={classNames(styles.errorMessage, 't-helper')}>
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default Input;
