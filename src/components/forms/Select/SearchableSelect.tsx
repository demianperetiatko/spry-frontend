import React, { useState, useEffect, useRef } from 'react';
import { DropDownMenu, Input } from 'components/forms';
import styles from './Select.module.scss';

interface Option {
  label: string;
  value: string | number;
}

interface SearchableSelectProps {
  selectedValue: string | number;
  onValueChange: (value: string | number) => void;
  options: Option[][] | Option[];
  placeholder?: string;
  size?: 'medium' | 'large';
}

const SearchableSelect: React.FC<SearchableSelectProps> = ({
  selectedValue,
  onValueChange,
  options,
  placeholder = '',
  size = 'medium',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredOptions, setFilteredOptions] = useState(options);
  const selectRef = useRef<HTMLDivElement | null>(null);

  const handleOptionSelect = (value: string | number) => {
    onValueChange(value);
    setIsOpen(false);
  };

  const toggleDropDownVisibility = () => {
    setIsOpen(!isOpen);
    setSearchTerm('');
  };

  useEffect(() => {
    const updateFilteredOptions = () => {
      if (searchTerm.trim() !== '') {
        const filtered = options.map((group) =>
          group.filter((option) =>
            option.label.toLowerCase().includes(searchTerm.toLowerCase()),
          ),
        );
        setFilteredOptions(filtered);
      } else {
        setFilteredOptions(options);
      }
    };

    updateFilteredOptions();
  }, [searchTerm, options]);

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

  const selectedOption = options
    .flat()
    .find((option) => option.value === selectedValue);

  return (
    <div className={styles['select-container']} ref={selectRef}>
      <Input
        size={size}
        value={!isOpen && selectedOption ? selectedOption.label : searchTerm}
        placeholder={placeholder}
        onChange={(value) => setSearchTerm(value)}
        onClick={toggleDropDownVisibility}
        icon={isOpen ? 'RiArrowUpSLine' : 'RiArrowDownSLine'}
        iconPosition="right"
        readOnly={!isOpen}
      />
      {isOpen && (
        <DropDownMenu
          value={selectedValue}
          options={filteredOptions}
          onSelect={handleOptionSelect}
          size={size}
          width="100%"
          noOptionsMessage={`No results for + ${searchTerm}`}
        />
      )}
    </div>
  );
};

export default SearchableSelect;
