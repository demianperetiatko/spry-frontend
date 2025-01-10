import React, { FC, MouseEventHandler, ReactNode } from 'react';
import classNames from 'classnames';
import { Icon } from 'components/forms';
import styles from './Button.module.scss';

interface ButtonProps {
  onClick: MouseEventHandler<HTMLButtonElement>;
  icon?: string;
  disabled?: boolean;
  type?: 'primary' | 'secondary' | 'tertiary' | 'dark';
  color?: 'error';
  size?: 'small' | 'medium' | 'large';
  children?: ReactNode;
  className?: string;
}

const Button: FC<ButtonProps> = ({
  onClick,
  icon,
  disabled = false,
  type = 'primary',
  color,
  size = 'medium',
  children,
  className,
}) => {
  const content =
    typeof children === 'string' ? (
      <p className={'t-subheader1'}>{children}</p>
    ) : (
      children
    );
  return (
    <button
      className={classNames(
        styles.button,
        styles[`button-${type}`],
        styles[`button-${size}`],
        { [styles[`button-color-${color}`]]: color },
        { [styles['button-disabled']]: disabled },
        { [styles[`button-icon-${size}`]]: !content },
        className,
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {icon && <Icon name={icon} size={getIconSize(size)} />}
      {content}
    </button>
  );
};

const getIconSize = (buttonSize: string): number => {
  return buttonSize === 'small' ? 16 : 18;
};

export default Button;
