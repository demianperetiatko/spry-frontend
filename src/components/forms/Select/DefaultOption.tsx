import { RiCheckLine } from '@remixicon/react';
import { components, OptionProps, GroupBase } from 'react-select';

import Icon from '../Icon';
import Avatar from 'components/Avatar/Avatar';

export type DefaultOptionProps<T = string | number> = {
  label: string;
  value: T;
  isFixed?: boolean;
  icon?: string;
  showAvatar?: boolean;
  avatar?: string | null;
  [x: string]: any;
};

function DefaultOption<
  T = string | number,
  Option extends DefaultOptionProps<T> = DefaultOptionProps<T>,
  IsMulti extends boolean = false,
  Group extends GroupBase<Option> = GroupBase<Option>,
>(props: OptionProps<Option, IsMulti, Group>) {
  const { data } = props;
  const icon = data.icon;
  const showAvatar = data.showAvatar;
  const avatar = data.avatar;

  return (
    <components.Option {...props}>
      <div className="flex items-center justify-between min-h-5.5">
        <div className="flex items-center">
          {icon && <Icon name={icon} className="mr-2" size={18} />}
          {showAvatar && (
            <Avatar
              size="small"
              isRounded={true}
              className="mr-2"
              src={avatar}
              name={data.label}
            />
          )}
          {props.label}
        </div>
        {props.isSelected && <RiCheckLine className="ml-3" size={18} />}
      </div>
    </components.Option>
  );
}

export default DefaultOption;
