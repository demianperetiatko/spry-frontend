import React, { FC, ReactNode, useState, useRef } from 'react';
import classNames from 'classnames';
import { Select } from 'components/forms';
import { SelectOptionProps } from 'components/forms/Select/Select';
import { Button } from 'components/forms';
import { useOnClickOutside } from 'globals/hooks';

import styles from './ButtonWithDropDown.module.scss';

type Option = {
  label: string;
  value: string | number;
};

type ButtonWithDropDownProps = {
  onSelect: (value: any) => void;
  icon?: string;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'tertiary' | 'dark';
  size?: 'small' | 'medium' | 'large';
  options?: Option[];
  children?: ReactNode;
  direction?: 'up' | 'down';
  align?: 'left' | 'right';
  className?: string;
  menuWidth?: number | string;
  menuMinWidth?: number | string;
};

const ButtonWithDropDown: FC<ButtonWithDropDownProps> = ({
  onSelect,
  icon,
  disabled = false,
  variant = 'primary',
  size = 'medium',
  options = [],
  children,
  direction = 'down',
  align = 'right',
  className,
  menuWidth,
  menuMinWidth = 200,
}) => {
  const selectOptions: SelectOptionProps<string | number>[] = options.map(
    (option) => ({
      label: option.label,
      value: option.value,
    }),
  );

  const [menuIsOpen, setMenuIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useOnClickOutside(containerRef as React.RefObject<HTMLElement>, () => {
    if (menuIsOpen) {
      setMenuIsOpen(false);
    }
  });

  const handleChange = (
    selectedOption: SelectOptionProps<string | number> | null,
  ) => {
    if (selectedOption) {
      onSelect(selectedOption.value);
      setMenuIsOpen(false);
    }
  };

  return (
    <div ref={containerRef}>
      <Select
        options={selectOptions}
        onChange={handleChange}
        value={null}
        isDisabled={disabled}
        className={className}
        components={{
          Control: ({ innerProps, selectProps, ...props }) => {
            return (
              <Button
                icon={icon}
                variant={variant}
                size={size}
                disabled={disabled}
                className={classNames(
                  className,
                  menuIsOpen && styles.menuActive,
                )}
                onClick={() => setMenuIsOpen(!menuIsOpen)}
              >
                {children}
              </Button>
            );
          },
          DropdownIndicator: null,
          IndicatorSeparator: null,
        }}
        isSearchable={false}
        controlShouldRenderValue={false}
        menuPlacement={direction === 'up' ? 'top' : 'bottom'}
        menuPosition="absolute"
        menuIsOpen={menuIsOpen}
        onMenuOpen={() => {
          setMenuIsOpen(true);
        }}
        onMenuClose={() => {
          setMenuIsOpen(false);
        }}
        styles={{
          menu: (base) => ({
            ...base,
            width: menuWidth || 'auto',
            minWidth: menuMinWidth,
            whiteSpace: 'nowrap',
            ...(align === 'left' && {
              left: 0,
              right: 'auto',
            }),
            ...(align === 'right' && {
              right: 0,
              left: 'auto',
            }),
          }),
        }}
      />
    </div>
  );
};
export default ButtonWithDropDown;
