import React from 'react';
import classNames from 'classnames';
import { useLocation, useNavigate } from 'react-router-dom';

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
      className={classNames(
        'h-10.5 mx-2 cursor-pointer',
        isTabActive ? 'text-neutral-80' : 'text-neutral-70',
      )}
      onClick={() => {
        if (onClick) {
          onClick();
        } else if (linkTo) {
          navigate(linkTo);
        }
      }}
    >
      <div className="px-2 py-1 mb-1.5 hover:bg-neutral-25 hover:rounded-md">
        <span className="t-body1">{label}</span>
      </div>
      {isTabActive && (
        <div className="h-1 bg-neutral-70 rounded-t-sm w-10 mx-auto" />
      )}
    </div>
  );
};

export default Tab;
