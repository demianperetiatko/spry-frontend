import React from 'react';
import classNames from 'classnames';
import Avatar from 'components/Avatar/Avatar';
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
    <div
      className={classNames(
        'flex items-center bg-transparent leading-3.5 text-left min-w-0',
        className,
      )}
    >
      <Avatar
        className="bg-neutral-30 mr-2"
        iconClassName="fill-neutral-70"
        size={size}
        src={userPic}
        name={userName}
        isRounded
      />
      <div className="w-full min-w-0">
        <span className="t-body2 font-medium! text-neutral-75 truncate w-full block">
          {onlyEmail ? email : userName} {renderPill()}
        </span>
        {userName && (
          <span
            className={classNames('t-helper text-neutral-60 leading-4!', {
              'truncate w-full block': truncateEmail,
            })}
          >
            {email}
          </span>
        )}
      </div>
    </div>
  );
}
