import React from 'react';
import classNames from 'classnames';
import Avatar from 'components/Avatar/Avatar';
import styles from './UserChip.module.scss';
import Pill from '../../Pill/Pill';

type UserChipProps = {
  userName?: string | null;
  userPic?: string | null;
  email?: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
  isManager?: boolean;
  pillClassName?: string;
  truncateEmail?: boolean;
};

export default function UserChip({
  userName,
  userPic,
  email,
  className,
  pillClassName,
  size = 'medium',
  isManager = false,
  truncateEmail = true,
}: UserChipProps): JSX.Element {
  const onlyEmail = !userName;

  const renderPill = () => {
    if (isManager) {
      return <Pill className={pillClassName} label="Manager" color="info" />;
    }

    return null;
  };

  return (
    <div className={classNames(styles.userChip, className)}>
      <Avatar
        className={styles.userPic}
        iconClassName={styles.icon}
        size={size}
        src={userPic}
        name={userName}
        isRounded
      />
      <div className={styles.userInfoContainer}>
        <span className={styles.title}>
          {onlyEmail ? email : userName} {renderPill()}
        </span>
        {userName && (
          <span
            className={classNames(styles.subtitle, {
              [styles.truncateEmail]: truncateEmail,
            })}
          >
            {email}
          </span>
        )}
      </div>
    </div>
  );
}
