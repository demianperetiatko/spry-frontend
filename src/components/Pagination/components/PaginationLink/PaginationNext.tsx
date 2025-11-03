import React from 'react';
import { RiArrowRightSLine } from '@remixicon/react';
import classNames from 'classnames';
import { PaginationLink, type PaginationLinkProps } from './PaginationLink';
import styles from 'components/Pagination/Pagination.module.scss';

export const PaginationNext = ({
  className,
  disabled = false,
  ...props
}: PaginationLinkProps) => {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      disabled={disabled}
      className={classNames(styles.paginationNext, className)}
      {...props}
    >
      <span className={styles.nextText}>Next</span>
      <RiArrowRightSLine />
    </PaginationLink>
  );
};
