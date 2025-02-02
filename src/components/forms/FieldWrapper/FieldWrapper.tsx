import React from 'react';
import Label from '../Label/Label';
import styles from './FieldWrapper.module.scss';
import classNames from 'classnames';

interface FieldWrapperProps {
  label?: React.ReactNode;
  helperText?: string;
  errorMessage?: string;
  className?: string;
  children: React.ReactElement;
  size?: 'medium' | 'large';
}

const FieldWrapper = React.forwardRef<HTMLDivElement, FieldWrapperProps>(
  ({ label, helperText, errorMessage, className, children, size }, ref) => {
    return (
      <div className={classNames(styles.fieldContainer, className)}>
        <Label text={label} size={size} />
        {React.cloneElement(children, {
          isError: !!errorMessage,
          size: size,
          ref,
        })}
        {helperText && <p className={styles.helperText}>{helperText}</p>}
        {errorMessage && (
          <p className={classNames(styles.helperText, styles.errorText)}>
            {errorMessage}
          </p>
        )}
      </div>
    );
  },
);

export default FieldWrapper;
