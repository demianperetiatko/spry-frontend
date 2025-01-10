import React from 'react';
import classNames from 'classnames';
import styles from './Avatar.module.scss';
import DefaultAvatar from 'assets/images/default_avatar.svg';

type AvatarProps = {
  src?: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isRounded?: boolean;
  className?: string;
};

const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  size = 'md',
  isRounded = false,
  className,
}) => {
  const [hasError, setHasError] = React.useState(false);

  const handleError = () => {
    if (src !== DefaultAvatar) {
      setHasError(true);
    }
  };

  return (
    <img
      src={hasError || !src ? DefaultAvatar : src}
      alt={alt}
      className={classNames(
        styles.avatar,
        styles[size],
        { [styles.rounded]: isRounded },
        className,
      )}
      onError={handleError}
    />
  );
};

export default Avatar;
