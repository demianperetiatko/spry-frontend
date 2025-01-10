import React, { FC, ReactNode, useState } from 'react';
import { Button, DropDownMenu } from 'components/forms';
import useOnClickOutside from 'globals/hooks/useOnClickOutside';

type Option = {
  label: string;
  value: string | number;
};
type ButtonWithDropDownProps = {
  onSelect: (value: any) => void;
  icon?: string;
  disabled?: boolean;
  type?: 'primary' | 'secondary' | 'tertiary' | 'dark';
  size?: 'small' | 'medium' | 'large';
  options?: Option[];
  children?: ReactNode;
};

const ButtonWithDropDown: FC<ButtonWithDropDownProps> = ({
  onSelect,
  icon,
  disabled = false,
  type = 'primary',
  size = 'medium',
  options = [],
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleDropdownVisibility = () => {
    setIsOpen(!isOpen);
  };
  const containerRef = React.createRef<HTMLDivElement>();
  useOnClickOutside(containerRef, () => setIsOpen(false));

  const selectOption = (value) => {
    onSelect(value);
    setIsOpen(!isOpen);
  };

  return (
    <div style={{ position: 'relative' }} ref={containerRef}>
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
        <DropDownMenu options={options} onSelect={selectOption} size={size} />
      )}
    </div>
  );
};
export default ButtonWithDropDown;
