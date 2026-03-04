import React from 'react';
import Label from '../Label/Label';
import styles from './FieldWrapper.module.scss';
import classNames from 'classnames';

interface ChildProps {
  isError?: boolean;
  size?: 'medium' | 'large';
}

interface FieldWrapperProps {
  children: React.ReactElement<ChildProps>;
  label?: React.ReactNode;
  helperText?: string;
  errorMessage?: string;
  className?: string;
  errorClassName?: string;
  size?: 'medium' | 'large';
}

const FieldWrapper = ({
  label,
  helperText,
  errorMessage,
  className,
  errorClassName,
  children,
  size,
}: FieldWrapperProps) => {
  return (
    <div className={classNames(styles.fieldContainer, className)}>
      <Label text={label} size={size} />
      {React.cloneElement(children, {
        isError: !!errorMessage,
        size: size,
      })}
      {helperText && <p className={styles.helperText}>{helperText}</p>}
      {errorMessage && (
        <p
          className={classNames(
            styles.helperText,
            styles.errorText,
            errorClassName,
          )}
        >
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default FieldWrapper;
