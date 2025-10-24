import React from 'react';
import { RiMoreLine } from '@remixicon/react';
import classNames from 'classnames';
import styles from 'components/Pagination/Pagination.module.scss';

export const PaginationEllipsis = ({
  className,
  ...props
}: React.ComponentProps<'span'>) => {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={classNames(styles.paginationEllipsis, className)}
      {...props}
    >
      <RiMoreLine className={styles.paginationEllipsisIcon} />
      <span className={styles.srOnly}>More pages</span>
    </span>
  );
};

PaginationEllipsis.displayName = 'PaginationEllipsis';
