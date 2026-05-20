import React, { ReactNode, useState } from 'react';
import classNames from 'classnames';
import { Button } from 'components/forms';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from 'components/ui/dropdown-menu';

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

const ButtonWithDropDown = ({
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
}: ButtonWithDropDownProps) => {
  const [menuIsOpen, setMenuIsOpen] = useState(false);

  const handleSelect = (value: string | number) => {
    onSelect(value);
    setMenuIsOpen(false);
  };

  return (
    <DropdownMenu open={menuIsOpen} onOpenChange={setMenuIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          icon={icon}
          variant={variant}
          size={size}
          disabled={disabled}
          onClick={() => {}}
          className={classNames(
            className,
            menuIsOpen && 'bg-neutral-20 hover:bg-neutral-30',
          )}
        >
          {children}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side={direction === 'up' ? 'top' : 'bottom'}
        align={align === 'left' ? 'start' : 'end'}
        style={{
          width: menuWidth || 'auto',
          minWidth: menuMinWidth,
        }}
        className="w-auto whitespace-nowrap"
      >
        {options.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onSelect={() => handleSelect(option.value)}
            className="cursor-pointer"
          >
            {option.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ButtonWithDropDown;
