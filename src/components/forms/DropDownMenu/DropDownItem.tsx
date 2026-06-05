import React from 'react';
import classNames from 'classnames';
import { Icon } from 'components/forms';
import { Option } from './DropDownMenu';
export type DropDownItemProps = {
  option: Option;
  isSelected: boolean;
  size: 'small' | 'medium' | 'large';
  onSelect: (value: Option['value']) => void;
};

const sizeClass = {
  small: 'h-6',
  medium: 'h-8',
  large: 'h-10',
};

const DropDownItem = ({
  option,
  isSelected,
  size,
  onSelect,
}: DropDownItemProps): JSX.Element => {
  const handleClick = () => onSelect(option.value);

  return (
    <div
      className={classNames(
        'px-2 py-1.5 cursor-pointer w-full bg-neutral-0 text-neutral-70 flex justify-between items-center rounded-lg mb-1 last:mb-0 hover:bg-neutral-20',
        sizeClass[size],
        { 'bg-neutral-20 text-neutral-80': isSelected },
      )}
      onClick={handleClick}
    >
      <div className="flex items-center [&_p]:m-0">
        {option.icon && (
          <Icon className="mr-1.5" name={option.icon} size={18} />
        )}
        <p className="t-body2">{option.label}</p>
      </div>
      {isSelected && <Icon size={18} name="RiCheckLine" />}
    </div>
  );
};

export default DropDownItem;
