import React from 'react';
import classNames from 'classnames';
import { Icon } from 'components/forms';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './SidebarItem.module.scss';

type SidebarItemProps = {
  icon?: string;
  label: string;
  expanded: boolean;
  linkTo: string;
};

const SidebarItem = ({
  icon,
  label,
  expanded,
  linkTo,
}: SidebarItemProps): JSX.Element => {
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = location.pathname.includes(linkTo);

  const getIconType = () => {
    return isActive ? icon?.replace('Line', 'Fill') : icon;
  };

  return (
    <div
      className={classNames(
        styles.item,
        {
          [styles.active]: isActive,
        },
        't-subheader1',
      )}
      onClick={() => navigate(linkTo)}
    >
      {icon && <Icon name={getIconType()} size={18} />}
      {expanded && <span className={styles.itemLabel}>{label}</span>}
    </div>
  );
};

export default SidebarItem;
