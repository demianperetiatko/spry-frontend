import React from 'react';
import cx from 'classnames';

type TransparentButtonProps = {
  onClick?: (event?: React.MouseEvent<HTMLElement>) => void;
  children: React.ReactNode;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

function TransparentButton({
  children,
  onClick,
  className,
  ...rest
}: TransparentButtonProps): JSX.Element {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        'bg-transparent border-0 p-0 outline-none cursor-pointer appearance-none text-inherit font-inherit',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export default TransparentButton;
