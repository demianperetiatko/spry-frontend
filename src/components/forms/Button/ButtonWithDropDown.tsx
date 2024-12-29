import React, { FC, MouseEventHandler, ReactNode, useState } from 'react';
import { Button, DropDownBlock, DropDownContainer } from 'components/forms';

interface Option {
  label: string;
  value: string | number;
}
interface ButtonWithDropDownProps {
  onClick: MouseEventHandler<HTMLButtonElement>;
  icon?: string;
  disabled?: boolean;
  type?: 'primary' | 'secondary' | 'tertiary' | 'dark';
  size?: 'small' | 'medium' | 'large';
  options?: Option[];
  optionWidth?: '100%';
  children?: ReactNode;
}

const ButtonWithDropDown: FC<ButtonWithDropDownProps> = ({
  onClick,
  icon,
  disabled = false,
  type = 'primary',
  size = 'medium',
  options = [],
  optionWidth = '100%',
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleDropdownVisibility = () => {
    setIsOpen(!isOpen);
  };

  const selectOption = (value) => {
    onClick(value);
    setIsOpen(!isOpen);
  };

  return (
    <div style={{ position: 'relative' }}>
      <Button
        icon={icon}
        disabled={disabled}
        type={type}
        size={size}
        onClick={toggleDropdownVisibility}
      >
        {children}
      </Button>
      {isOpen && (
        <DropDownContainer width={optionWidth}>
          <DropDownBlock options={options} onSelect={selectOption} />
        </DropDownContainer>
      )}
    </div>
  );
};
export default ButtonWithDropDown;
