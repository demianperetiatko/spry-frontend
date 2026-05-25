import React, { HTMLAttributes } from 'react';
import { cn } from 'globals/utils/cn';
import { RiCloseFill } from '@remixicon/react';
import { Button } from 'components/ui/button';

type PillColor = 'default' | 'error' | 'success' | 'info';

type PillProps = HTMLAttributes<HTMLDivElement> & {
  label: string;
  color?: PillColor;
  onDelete?: () => void;
  variant?: 'default' | 'outline';
  rounded?: boolean;
};

const colorVariants = {
  default: 'text-neutral-70 bg-neutral-25 hover:bg-neutral-30',
  error: 'text-red-70 bg-red-10',
  success: 'text-green-70 bg-green-10',
  info: 'text-blue-70 bg-blue-10',
};

const outlineVariants = {
  default: 'border-neutral-25',
  error: 'border-red-70',
  success: 'border-green-70',
  info: 'border-blue-70',
};

export default function Pill({
  label,
  color = 'default',
  variant = 'default',
  className,
  onDelete,
  rounded = false,
  ...rest
}: PillProps) {
  return (
    <div
      className={cn(
        'px-2 py-1 rounded flex flex-row items-center cursor-default transition-colors t-helper',
        variant === 'outline'
          ? ['bg-transparent border', outlineVariants[color]]
          : colorVariants[color],
        rounded && 'rounded-full',
        className,
      )}
      {...rest}
    >
      <span className="font-medium overflow-hidden text-ellipsis whitespace-nowrap">
        {label}
      </span>
      {onDelete && (
        <Button
          variant="unstyled"
          size="unstyled"
          onClick={onDelete}
          className="flex items-center -mr-1 ml-1 opacity-60 text-inherit hover:opacity-100 transition-opacity"
        >
          <RiCloseFill size={16} />
        </Button>
      )}
    </div>
  );
}
