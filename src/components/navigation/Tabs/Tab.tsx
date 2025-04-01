import React from 'react';
import classNames from 'classnames';
import { useLocation, useNavigate } from 'react-router-dom';

import styles from './Tabs.module.scss';

export type TabProps = {
  label: string;
  linkTo?: string;
  onClick?: () => void;
  isActive?: boolean;
};

const Tab = ({
  label,
  linkTo,
  onClick,
  isActive = false,
}: TabProps): JSX.Element => {
  const navigate = useNavigate();
  const location = useLocation();
  const normalizePath = (path: string): string => path.replace(/\/+$/, '');
  const isTabActive =
    isActive ||
    (linkTo && normalizePath(location.pathname) === normalizePath(linkTo));

  return (
    <div
      className={classNames(styles.tabContainer, {
        [styles.selected]: isTabActive,
      })}
      onClick={() => {
        if (onClick) {
          onClick();
        } else if (linkTo) {
          navigate(linkTo);
        }
      }}
    >
      <div className={styles.textContainer}>
        <span className="t-body1">{label}</span>
      </div>
      {isTabActive && <div className={styles.border} />}
    </div>
  );
};

export default Tab;
