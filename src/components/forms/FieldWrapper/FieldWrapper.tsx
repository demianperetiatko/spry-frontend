import React from 'react';
import Label from '../Label/Label';
import styles from './FieldWrapper.module.scss';
import classNames from 'classnames';

interface FieldWrapperProps {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  children: React.ReactElement;
}

const FieldWrapper: React.FC<FieldWrapperProps> = ({
  label,
  helperText,
  errorMessage,
  children,
}) => {
  return (
    <div className={styles.fieldContainer}>
      <Label text={label} />
      {React.cloneElement(children, { error: !!errorMessage })}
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
