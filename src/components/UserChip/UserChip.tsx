import { RiUserLine } from '@remixicon/react';
import styles from './UserChip.module.scss';
import React from 'react';

type UserChipProps = {
  userName?: string;
  userPic?: string;
  email: string;
};

export default function UserChip({
  userName,
  userPic,
  email,
}: UserChipProps): JSX.Element {
  const onlyEmail = !userName;

  return (
    <div className={styles.userChip}>
      <div
        className={styles.userPic}
        style={{ backgroundImage: `url(${userPic})` }}
      >
        {!userPic && <RiUserLine size={16} />}
      </div>
      <div>
        <span className={styles.title}>{onlyEmail ? email : userName}</span>
        {userName && <span className={styles.subtitle}>{email}</span>}
      </div>
    </div>
  );
}
