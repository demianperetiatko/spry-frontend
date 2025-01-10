import { RiUserLine } from '@remixicon/react';
import styles from './UserChip.module.scss';
import React from 'react';
import classNames from 'classnames';

type UserChipProps = {
  userName?: string;
  userPic?: string;
  email?: string;
  size?: 'small' | 'medium' | 'large';
};

const iconSizes: { [key: string]: number } = {
  small: 14,
  medium: 16,
  large: 18,
};

export default function UserChip({
  userName,
  userPic,
  email,
  size = 'medium',
}: UserChipProps): JSX.Element {
  const onlyEmail = !userName;

  const iconSize = iconSizes[size];

  return (
    <div className={styles.userChip}>
      <div
        className={classNames(styles.userPic, styles[size])}
        style={{ backgroundImage: `url(${userPic})` }}
      >
        {!userPic && <RiUserLine size={iconSize} className={styles.icon} />}
      </div>
      <div>
        <span className={styles.title}>{onlyEmail ? email : userName}</span>
        {userName && <span className={styles.subtitle}>{email}</span>}
      </div>
    </div>
  );
}
