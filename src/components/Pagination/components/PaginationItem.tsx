import React from 'react';
import classNames from 'classnames';
import styles from 'components/Pagination/Pagination.module.scss';

export const PaginationItem = ({
  className,
  ...props
}: React.ComponentProps<'li'>) => {
  return (
    <li
      data-slot="pagination-item"
      className={classNames(styles.paginationItem, className)}
      {...props}
    />
  );
};

PaginationItem.displayName = 'PaginationItem';
