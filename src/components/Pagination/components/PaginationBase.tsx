import React from 'react';
import classNames from 'classnames';
import styles from 'components/Pagination/Pagination.module.scss';

export const PaginationBase = ({
  className,
  ...props
}: React.ComponentProps<'nav'>) => {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={classNames(styles.pagination, className)}
      {...props}
    />
  );
};

PaginationBase.displayName = 'Pagination';
