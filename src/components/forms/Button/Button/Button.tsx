import React, { FC, MouseEventHandler, ReactNode } from 'react';
import classNames from 'classnames';
import { Icon } from 'components/forms';
import styles from './Button.module.scss';
import { ReactComponent as LoadingRipples } from 'assets/images/loadingRipples.svg';

type DefaultProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

type ButtonProps = DefaultProps & {
  onClick: MouseEventHandler<HTMLButtonElement>;
  icon?: string;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'tertiary' | 'dark';
  size?: 'small' | 'medium' | 'large';
  children?: ReactNode;
  className?: string;
  isLoading?: boolean;
  loadingText?: string;
};

const Button: FC<ButtonProps> = ({
  onClick,
  icon,
  disabled = false,
  variant = 'primary',
  size = 'medium',
  type = 'button',
  children,
  className,
  isLoading,
  loadingText = 'Loading...',
  ...htmlButtonProps
}) => {
  const content =
    typeof children === 'string' ? (
      <span className={styles.buttonText}>{children}</span>
    ) : (
      children
    );
  return (
    <button
      className={classNames(
        styles.button,
        styles[`button-${variant}`],
        styles[`button-${size}`],
        { [styles['button-disabled']]: disabled },
        { [styles[`button-icon-${size}`]]: !content },
        className,
      )}
      onClick={onClick}
      disabled={disabled}
      {...htmlButtonProps}
    >
      {isLoading ? (
        <>
          <LoadingRipples className={styles.loadingIndicator} />
          <span className={styles.buttonText}>{loadingText}</span>
        </>
      ) : (
        <>
          {icon && <Icon name={icon} size={getIconSize(size)} />}
          {content}
        </>
      )}
    </button>
  );
};

const getIconSize = (buttonSize: string): number => {
  return buttonSize === 'small' ? 16 : 18;
};

export default Button;
