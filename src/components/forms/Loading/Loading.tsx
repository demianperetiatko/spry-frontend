import React from 'react';
import classNames from 'classnames';
import styles from './Loading.module.scss';

type LoadingProps = {
  isLoading: boolean;
  className?: string;
};

const Loading = ({
  isLoading,
  className,
}: LoadingProps): JSX.Element | null => {
  if (!isLoading) return null;

  return (
    <div className={classNames(styles.container, className)}>
      <div className={styles.wrapper}>
        <div className={styles.spinner} />
      </div>
    </div>
  );
};

export default Loading;
