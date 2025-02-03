import React, { forwardRef } from 'react';
import classNames from 'classnames';
import { Icon } from 'components/forms';
import styles from './Input.module.scss';

type HTMLInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'size' | 'prefix'
>;
type InputProps = HTMLInputProps & {
  icon?: string;
  iconPosition?: 'left' | 'right';
  prefix?: React.ReactNode;
  size?: 'medium' | 'large';
  isError?: boolean;
  className?: string;
  containerClassName?: string;
};

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      value,
      onChange,
      placeholder,
      icon,
      iconPosition = 'left',
      prefix,
      size = 'medium',
      isError,
      className,
      containerClassName,
      disabled,
      ...rest
    },
    ref,
  ) => {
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
        >
          {icon && <Icon name={icon} size={18} className={styles.icon} />}
          {prefix}
          <input
            ref={ref}
            className={classNames(styles.input, className)}
            value={value}
            placeholder={placeholder}
            onChange={onChange}
            {...rest}
          />
        </div>
      </div>
    );
  },
);

export default Input;
