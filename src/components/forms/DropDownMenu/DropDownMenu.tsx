import React from 'react';
import classNames from 'classnames';
import DropDownGroup from './DropDownGroup';
import styles from './DropDownMenu.module.scss';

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
  const hasGroupedOptions = hasOptions && Array.isArray(options[0]);

  return (
    <div
      className={classNames(
        styles.container,
        styles[align],
        styles[direction],
        className,
      )}
    >
      <div className={styles.menu}>
        {!hasOptions && (
          <div className={classNames(styles.item, styles[size])}>
            {noOptionsMessage}
          </div>
        )}

        {hasGroupedOptions ? (
          (options as Option[][]).map((group, index) => (
            <DropDownGroup
              key={index}
              options={group}
              selectedValue={value}
              size={size}
              onSelect={onSelect}
              showSeparator={index < options.length - 1}
            />
          ))
        ) : (
          <DropDownGroup
            options={options as Option[]}
            selectedValue={value}
            size={size}
            onSelect={onSelect}
          />
        )}
      </div>
    </div>
  );
};

export default DropDownMenu;
