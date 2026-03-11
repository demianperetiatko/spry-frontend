import React, { forwardRef } from 'react';
import classNames from 'classnames';
import styles from './Textarea.module.scss';

type HTMLTextareaProps = Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  'size'
>;
type TextareaProps = HTMLTextareaProps & {
  size?: 'medium' | 'large';
  isError?: boolean;
  className?: string;
  containerClassName?: string;
};

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      value,
      onChange,
      placeholder,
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
      <div
        className={classNames(
          styles.textareaContainer,
          styles[size],
          {
            [styles.disabled]: disabled,
            [styles.hasError]: isError,
          },
          containerClassName,
        )}
      >
        <textarea
          ref={ref}
          className={classNames(styles.textarea, className)}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          disabled={disabled}
          {...rest}
        />
      </div>
    );
  },
);

export default Textarea;
