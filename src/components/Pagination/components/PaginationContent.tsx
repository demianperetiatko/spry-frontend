import React from 'react';
import classNames from 'classnames';
import styles from 'components/Pagination/Pagination.module.scss';

export const PaginationContent = ({
  className,
  ...props
}: React.ComponentProps<'ul'>) => {
  return (
    <ul
      data-slot="pagination-content"
      className={classNames(styles.paginationContent, className)}
      {...props}
    />
  );
};

PaginationContent.displayName = 'PaginationContent';
