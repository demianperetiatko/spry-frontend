import React from 'react';
import DropDownItem from './DropDownItem';
import { Option } from './DropDownMenu';
import styles from './DropDownMenu.module.scss';

type DropDownGroupProps = {
  options: Option[];
  selectedValue: Option['value'];
  size: 'small' | 'medium' | 'large';
  onSelect: (value: Option['value']) => void;
  showSeparator?: boolean;
};

const DropDownGroup = ({
  options,
  selectedValue,
  size,
  onSelect,
  showSeparator = false,
}: DropDownGroupProps): JSX.Element => {
  return (
    <>
      {options.map((option) => (
        <DropDownItem
          key={option.value}
          option={option}
          isSelected={option.value === selectedValue}
          size={size}
          onSelect={onSelect}
        />
      ))}
      {showSeparator && <div className={styles.separator} />}
    </>
  );
};

export default DropDownGroup;
