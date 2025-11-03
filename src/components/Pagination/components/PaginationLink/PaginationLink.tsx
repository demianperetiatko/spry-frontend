import React from 'react';
import classNames from 'classnames';
import styles from 'components/Pagination/Pagination.module.scss';

export type PaginationLinkProps = {
  isActive?: boolean;
  size?: 'icon' | 'default';
  disabled?: boolean;
} & React.ComponentProps<'a'>;

export const PaginationLink = ({
  className,
  isActive,
  size = 'icon',
  disabled = false,
  children,
  ...props
}: PaginationLinkProps) => {
  return (
    <a
      aria-current={isActive ? 'page' : undefined}
      data-slot="pagination-link"
      data-active={isActive}
      className={classNames(
        styles.paginationLink,
        styles[`paginationLink-${size}`],
        isActive
          ? styles['paginationLink-active']
          : styles['paginationLink-inactive'],
        disabled && styles['paginationLink-disabled'],
        className,
      )}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      style={{
        pointerEvents: disabled ? 'none' : 'auto',
        opacity: disabled ? 0.5 : 1,
      }}
      {...props}
    >
      {children}
    </a>
  );
};
