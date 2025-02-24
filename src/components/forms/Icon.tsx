import React from 'react';
import * as RemixIcons from '@remixicon/react';
import DollarSign from 'assets/images/icons/dollar.svg?react';
import DefaultLogo from 'assets/images/default_logo.svg?react';
import ChromeColor from 'assets/images/icons/chrome-color.svg?react';
import Facebook from 'assets/images/icons/facebook.svg?react';
import GoogleColor from 'assets/images/icons/google-color.svg?react';
import Instagram from 'assets/images/icons/instagram.svg?react';
import Linkedin from 'assets/images/icons/linkedin.svg?react';
import X from 'assets/images/icons/x.svg?react';

const customIcons = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  X: X,
  'dollar-icon': DollarSign,
  logo: DefaultLogo,
  'google-color': GoogleColor,
  'chrome-color': ChromeColor,
};

type IconProps = {
  name: string;
  size?: number;
  color?: string;
  className?: string;
};

const Icon = ({
  name,
  size = 18,
  color,
  className,
}: IconProps): JSX.Element | null => {
  if (customIcons[name]) {
    const CustomIcon = customIcons[name];
    return (
      <CustomIcon
        width={size}
        height={size}
        fill={color}
        className={className}
      />
    );
  }

  if (name in RemixIcons) {
    const RemixIcon = RemixIcons[name as keyof typeof RemixIcons] as React.FC<{
      size?: number;
      color?: string;
      className?: string;
    }>;
    return <RemixIcon size={size} color={color} className={className} />;
  }

  return null;
};

export default Icon;
