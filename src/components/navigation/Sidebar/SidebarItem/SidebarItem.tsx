import React from 'react';
import classNames from 'classnames';
import { Icon } from 'components/forms';
import { useNavigate, useLocation } from 'react-router-dom';
import { logEventObject } from 'globals/utils/amplitude';
import { AmplitudeEvent } from '../types';

type SidebarItemProps = {
  icon?: string;
  label?: string;
  expanded: boolean;
  linkTo?: string;
  amplitudeEvent?: AmplitudeEvent;
  onClick?: () => void;
  isActive?: boolean;
};

const SidebarItem = ({
  icon,
  label,
  expanded,
  linkTo,
  amplitudeEvent,
  onClick,
  isActive: isActiveProp,
}: SidebarItemProps): JSX.Element => {
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = isActiveProp ?? (linkTo ? location.pathname.includes(linkTo) : false);

  const renderIcon = () => {
    if (icon) {
      return (
        <Icon name={isActive ? icon.replace('Line', 'Fill') : icon} size={18} />
      );
    }
    return null;
  };

  const onClickHandler = () => {
    if (amplitudeEvent) {
      logEventObject(amplitudeEvent);
    }
    if (onClick) {
      onClick();
    } else {
      linkTo && navigate(linkTo);
    }
  };
  return (
    <div
      className={classNames(
        'flex items-center cursor-pointer h-9.5 rounded-md px-2.5 mb-1 text-neutral-70 hover:text-neutral-80 hover:bg-neutral-25 t-subheader1',
        { 'text-neutral-80 bg-neutral-30': isActive },
      )}
      onClick={onClickHandler}
    >
      {renderIcon()}
      {expanded && <span className="ml-2 w-36.25">{label}</span>}
    </div>
  );
};

export default SidebarItem;
