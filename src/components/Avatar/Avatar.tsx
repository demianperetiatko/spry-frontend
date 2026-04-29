import React from 'react';
import { RiUserLine } from '@remixicon/react';
import { cva } from 'class-variance-authority';
import { cn } from 'globals/utils/cn';
// TODO: remove after testing
// import styles from './Avatar.module.scss';

const avatarVariants = cva(
  'flex shrink-0 items-center justify-center bg-neutral-30 bg-cover bg-center bg-no-repeat',
  {
    variants: {
      size: {
        small: 'h-5 w-5',
        medium: 'h-7 w-7',
        large: 'h-[34px] w-[34px]',
      },
      isRounded: {
        true: 'rounded-full',
        false: 'rounded-[8px]',
      },
    },
    defaultVariants: {
      size: 'large',
      isRounded: false,
    },
  },
);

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

const getIconClass = (size: AvatarProps['size']) => {
  switch (size) {
    case 'small':
      return 'h-[14px] w-[14px] text-neutral-70';
    case 'medium':
      return 'h-4 w-4 text-neutral-70';
    case 'large':
    default:
      return 'h-[18px] w-[18px] text-neutral-70';
  }
};

const getTextClass = (size: AvatarProps['size']) => {
  switch (size) {
    case 'small':
      return 'text-[10px] text-neutral-60 select-none';
    case 'medium':
      return 'text-xs text-neutral-60 select-none';
    case 'large':
    default:
      return 'text-sm text-neutral-60 select-none';
  }
};

const Avatar = ({
  src,
  name,
  size = 'large',
  isRounded = false,
  className,
  iconClassName,
  customContent,
}: AvatarProps) => {
  const firstLetter = getFirstLetter(name);

  return (
    <div
      className={cn(avatarVariants({ size, isRounded }), className)}
      style={src ? { backgroundImage: `url(${src})` } : undefined}
    >
      {customContent && (
        <div className="flex h-full w-full items-center justify-center">
          {customContent}
        </div>
      )}
      {!src && !customContent && firstLetter && (
        <span className={getTextClass(size)}>{firstLetter}</span>
      )}
      {!src && !customContent && !firstLetter && (
        <RiUserLine className={cn(getIconClass(size), iconClassName)} />
      )}
    </div>
  );
};

export default Avatar;
