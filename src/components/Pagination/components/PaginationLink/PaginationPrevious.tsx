import React from 'react';
import { RiArrowLeftSLine } from '@remixicon/react';
import classNames from 'classnames';
import { PaginationLink, type PaginationLinkProps } from './PaginationLink';
import styles from 'components/Pagination/Pagination.module.scss';

export const PaginationPrevious = ({
  className,
  disabled = false,
  ...props
}: PaginationLinkProps) => {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      disabled={disabled}
      className={classNames(styles.paginationPrevious, className)}
      {...props}
    >
      <RiArrowLeftSLine />
      <span className={styles.previousText}>Previous</span>
    </PaginationLink>
  );
};
