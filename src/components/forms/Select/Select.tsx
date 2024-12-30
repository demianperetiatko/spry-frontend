import React, { useState, useEffect, useRef } from 'react';
import { DropDownContainer, DropDownBlock, Input } from 'components/forms';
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
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const toggleDropdownVisibility = () => setIsOpen(!isOpen);

  const selectOption = (value: string | number) => {
    onValueChange(value);
    setIsOpen(false);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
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

  const hasNestedOptions = Array.isArray(options[0]);
  const allOptions = options.flat();
  const currentOption = allOptions.find(
    (option) => option.value === selectedValue,
  );

  return (
    <div className={styles['select-container']} ref={dropdownRef}>
      <Input
        value={currentOption.label}
        size={size}
        readOnly={true}
        onClick={toggleDropdownVisibility}
        icon={isOpen ? 'RiArrowUpSLine' : 'RiArrowDownSLine'}
        iconPosition="right"
      />
      {isOpen && (
        <DropDownContainer>
          {hasNestedOptions ? (
            options.map((group, index) => (
              <React.Fragment key={index}>
                <DropDownBlock
                  value={selectedValue}
                  options={group}
                  onSelect={selectOption}
                  size={size}
                />
                {index < options.length - 1 && (
                  <div className={styles.separator} />
                )}
              </React.Fragment>
            ))
          ) : (
            <DropDownBlock
              value={selectedValue}
              options={options as Option[]}
              onSelect={selectOption}
            />
          )}
        </DropDownContainer>
      )}
    </div>
  );
};

export default Select;
