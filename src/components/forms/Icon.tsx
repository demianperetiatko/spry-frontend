import React from 'react';
import * as RemixIcons from '@remixicon/react';
import { ReactComponent as DollarSign } from 'assets/images/icons/dollar.svg';
import { ReactComponent as DefaultLogo } from 'assets/images/default_logo.svg';
import { ReactComponent as SmallSearch } from 'assets/images/icons/small_search.svg';
import { ReactComponent as ChromeColor } from 'assets/images/icons/chrome-color.svg';
import { ReactComponent as Facebook } from 'assets/images/icons/facebook.svg';
import { ReactComponent as GoogleColor } from 'assets/images/icons/google color.svg';
import { ReactComponent as Instagram } from 'assets/images/icons/instagram.svg';
import { ReactComponent as Linkedin } from 'assets/images/icons/linkedin.svg';
import { ReactComponent as X } from 'assets/images/icons/x.svg';

const customIcons = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  X: X,
  'dollar-icon': DollarSign,
  logo: DefaultLogo,
  small_search: SmallSearch,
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
  let IconComponent = null;

  if (customIcons[name]) {
    IconComponent = customIcons[name];
    return <IconComponent width={size} height={size} fill={color} />;
  } else if (RemixIcons[name]) {
    IconComponent = RemixIcons[name];
    return <IconComponent size={size} color={color} className={className} />;
  }
  return null;
};

export default Icon;
