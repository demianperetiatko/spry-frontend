import React, { useState, useEffect, useRef } from 'react';
import { Input, DropDownMenu } from 'components/forms';
import styles from './Select.module.scss';

interface Option {
  label: string;
  value: string | number;
}

interface SelectProps {
  selectedValue: string | number;
  onValueChange: (value: string | number) => void;
  options: Option[][] | Option[];
  size?: 'medium' | 'large';
}

const Select: React.FC<SelectProps> = ({
  selectedValue,
  onValueChange,
  options,
  size = 'medium',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement | null>(null);

  const toggleDropdownVisibility = () => setIsOpen(!isOpen);

  const selectOption = (value: string | number) => {
    onValueChange(value);
    setIsOpen(false);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      selectRef.current &&
      !selectRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const allOptions = options.flat();
  const currentOption = allOptions.find(
    (option) => option.value === selectedValue,
  );

  return (
    <div className={styles['select-container']} ref={selectRef}>
      <Input
        value={currentOption.label}
        size={size}
        readOnly={true}
        onClick={toggleDropdownVisibility}
        icon={isOpen ? 'RiArrowUpSLine' : 'RiArrowDownSLine'}
        iconPosition="right"
      />
      {isOpen && (
        <DropDownMenu
          value={currentOption.value}
          options={options}
          onSelect={selectOption}
          size={size}
          width="100%"
        />
      )}
    </div>
  );
};

export default Select;
