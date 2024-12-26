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
  icon?: string;
  size?: 'medium' | 'large';
  errorMessage?: string;
  onClick?: () => void;
  [key: string]: any;
}

const Input: FC<InputProps> = ({
  label,
  value,
  onChange,
  placeholder = '',
  description = '',
  disabled = false,
  icon = '',
  size = 'medium',
  errorMessage = '',
  onClick,
  ...rest
}) => {
  const onChangeValue = (e) => {
    onChange(e.target.value);
  };
  return (
    <div
      className={classNames(styles.inputGroup, styles[`inputGroup--${size}`])}
      onClick={onClick}
    >
      <Label text={label} size={size} />
      <div className={styles.inputFieldContainer}>
        <input
          className={classNames(
            styles.textInput,
            styles[`textInput--${size}`],
            {
              [styles['textInput--withIcon']]: icon,
              [styles['textInput--disabled']]: disabled,
              [styles['textInput--error']]: errorMessage,
              't-body2': size === 'medium',
              't-body-1': size === 'large',
            },
          )}
          value={value}
          placeholder={placeholder}
          onChange={onChangeValue}
          disabled={disabled}
          {...rest}
        />
        {icon && (
          <div className={styles.iconContainer}>
            <Icon name={icon} size={getIconSize(size)} />
          </div>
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

const getIconSize = (size: string): number => {
  return size === 'small' ? 16 : 18;
};

export default Input;
