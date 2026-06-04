import React from 'react';
import classNames from 'classnames';
import DropDownGroup from './DropDownGroup';
import DropDownItem from './DropDownItem';

export type Option = {
  value: string | number;
  label: string;
  icon?: string;
};

type DropDownMenuProps = {
  value?: Option['value'];
  options: Option[][] | Option[];
  onSelect: (value: Option['value']) => void;
  size?: 'small' | 'medium' | 'large';
  align?: 'left' | 'right';
  direction?: 'up' | 'down';
  noOptionsMessage?: string;
  className?: string;
};

const DropDownMenu = ({
  value = '',
  options = [],
  onSelect,
  size = 'medium',
  align = 'right',
  direction = 'down',
  noOptionsMessage = 'No options available',
  className,
}: DropDownMenuProps): JSX.Element => {
  const hasOptions = options.length > 0;

  const hasGroupedOptions = (
    options: Option[] | Option[][],
  ): options is Option[][] => {
    return hasOptions && Array.isArray(options[0]);
  };

  // Filter out empty groups
  const filteredOptions = Array.isArray(options[0])
    ? (options as Option[][]).filter((group) => group.length > 0)
    : options;

  const alignClass = align === 'right' ? 'right-0' : 'left-0';
  const directionClass =
    direction === 'up'
      ? 'bottom-full top-auto mb-[6px]'
      : 'top-[110%] bottom-auto';

  return (
    <div
      className={classNames(
        'absolute bg-neutral-0 rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.2)] z-1000 p-2 max-h-53 min-w-full w-max overflow-y-auto custom-scrollbar',
        alignClass,
        directionClass,
        className,
      )}
    >
      <div className="w-full flex flex-col">
        {!hasOptions && (
          <div
            className={classNames(
              'px-2 py-1.5 cursor-pointer w-full bg-neutral-0 text-neutral-70 flex justify-between items-center rounded-lg mb-1 last:mb-0',
              {
                'h-6': size === 'small',
                'h-8': size === 'medium',
                'h-10': size === 'large',
              },
            )}
          >
            {noOptionsMessage}
          </div>
        )}
        {hasGroupedOptions(filteredOptions) ? (
          filteredOptions.map((group: Option[], index: number) => (
            <DropDownGroup key={index}>
              {group.map((option) => (
                <DropDownItem
                  key={option.value}
                  option={option}
                  isSelected={option.value === value}
                  size={size}
                  onSelect={onSelect}
                />
              ))}
            </DropDownGroup>
          ))
        ) : (
          <DropDownGroup>
            {filteredOptions.map((option: Option) => (
              <DropDownItem
                key={option.value}
                option={option}
                isSelected={option.value === value}
                size={size}
                onSelect={onSelect}
              />
            ))}
          </DropDownGroup>
        )}
      </div>
    </div>
  );
};

export default DropDownMenu;
