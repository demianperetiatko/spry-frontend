import React from 'react';
import Label from '../Label/Label';
import styles from './FieldWrapper.module.scss';
import classNames from 'classnames';

interface ChildProps {
  isError?: boolean;
  size?: 'medium' | 'large';
}

interface FieldWrapperProps {
  label?: React.ReactNode;
  helperText?: string;
  errorMessage?: string;
  className?: string;
  children: React.ReactElement<ChildProps>;
  size?: 'medium' | 'large';
}

const FieldWrapper = ({
  label,
  helperText,
  errorMessage,
  className,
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
        <p className={classNames(styles.helperText, styles.errorText)}>
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default FieldWrapper;
