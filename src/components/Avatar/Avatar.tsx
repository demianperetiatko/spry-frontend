import React from 'react';
import classNames from 'classnames';
import { RiUserLine } from '@remixicon/react';
import styles from './Avatar.module.scss';

type AvatarProps = {
  src?: string | null;
  name?: string | null;
  size?: 'small' | 'medium' | 'large';
  isRounded?: boolean;
  className?: string;
  iconClassName?: string;
  customContent?: React.ReactNode;
};

const getFirstLetter = (name?: string | null) => {
  return name?.trim().charAt(0).toUpperCase() || '';
};

const Avatar: React.FC<AvatarProps> = ({
  src,
  name,
  size = 'large',
  isRounded = false,
  className,
  iconClassName,
  customContent,
}) => {
  const firstLetter = getFirstLetter(name);

  return (
    <div
      className={classNames(
        styles.avatar,
        styles[size],
        { [styles.rounded]: isRounded },
        className,
      )}
      style={{ backgroundImage: `url(${src})` }}
    >
      {customContent && (
        <div className={styles.customContent}>{customContent}</div>
      )}
      {!src && !customContent && firstLetter && (
        <span className={styles.nameInitial}>{firstLetter}</span>
      )}
      {!src && !customContent && !firstLetter && (
        <RiUserLine className={classNames(styles.icon, iconClassName)} />
      )}
    </div>
  );
};

export default Avatar;
