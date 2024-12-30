import React, { useState, useEffect, useRef } from 'react';
import { DropDownBlock, DropDownContainer, Input } from 'components/forms';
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
        <DropDownContainer>
          {filteredOptions.flat().length > 0 ? (
            filteredOptions.map((group, index) => (
              <React.Fragment key={index}>
                <DropDownBlock
                  value={selectedValue}
                  options={group}
                  onSelect={handleOptionSelect}
                  highlightSelected={true}
                />
                {index < filteredOptions.length - 1 && (
                  <div className={styles.divider} />
                )}
              </React.Fragment>
            ))
          ) : (
            <div className={styles['no-results']}>
              No results for{' '}
              <span className={styles['highlighted-text']}>"{searchTerm}"</span>
            </div>
          )}
        </DropDownContainer>
      )}
    </div>
  );
};

export default SearchableSelect;
