import { RiCheckLine } from '@remixicon/react';
import React from 'react';
import { components, OptionProps } from 'react-select';
import styles from './Select.module.scss';
import Icon from '../Icon';
import Avatar from 'components/Avatar/Avatar';

export type DefaultOptionProps = {
  label: string;
  value: string | number;
  isFixed?: boolean;
  icon?: string;
  showAvatar?: boolean;
  avatar?: string | null;
  [x: string]: any;
};

const DefaultOption = (props: OptionProps<DefaultOptionProps, false>) => {
  const icon = (props.data as any).icon;
  const showAvatar = (props.data as any).showAvatar;
  const avatar = (props.data as any).avatar;
  return (
    <components.Option {...props}>
      <div className={styles.defaultOption}>
        <div className={styles.label}>
          {icon && <Icon name={icon} className={styles.icon} size={18} />}
          {showAvatar && (
            <Avatar
              size="small"
              isRounded={true}
              className={styles.avatar}
              src={avatar}
            />
          )}
          {props.label}
        </div>
        {props.isSelected && <RiCheckLine size={18} />}
      </div>
    </components.Option>
  );
};

export default DefaultOption;
