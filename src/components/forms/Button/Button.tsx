import React, { FC, MouseEventHandler, ReactNode } from 'react';
import classNames from 'classnames';
import { Icon } from 'components/forms';
import styles from './Button.module.scss';

interface ButtonProps {
  onClick: MouseEventHandler<HTMLButtonElement>;
  icon?: string;
  disabled?: boolean;
  type?: 'primary' | 'secondary' | 'tertiary' | 'black';
  size?: 'small' | 'medium' | 'large';
  children?: ReactNode;
}

const Button: FC<ButtonProps> = ({
  onClick,
  icon = '',
  disabled = false,
  type = 'primary',
  size = 'medium',
  children,
}) => {
  return (
    <button
      className={classNames(
        styles.button,
        styles[`button--${type}`],
        styles[`button--${size}`],
        { [styles['button--disabled']]: disabled },
        { [styles[`button--icon--${size}`]]: !children },
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {icon && <Icon name={icon} size={getIconSize(size)} />}
      {children}
    </button>
  );
};

const getIconSize = (buttonSize: string): number => {
  return buttonSize === 'small' ? 16 : 18;
};

export default Button;
