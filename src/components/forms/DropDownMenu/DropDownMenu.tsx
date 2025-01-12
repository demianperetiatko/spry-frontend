import React, { Fragment } from 'react';
import classNames from 'classnames';
import Icon from '../Icon';
import styles from './DropDownMenu.module.scss';

type Option = {
  value: string | number;
  label: string;
  icon?: string;
};

type DropDownMenuProps = {
  value?: string | number;
  options: Option[][] | Option[];
  onSelect: (value: string | number) => void;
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
  const renderOptions = (optionGroup: Option[], isLastGroup: boolean) => (
    <>
      {optionGroup.map((option) => (
        <Fragment key={option.value}>
          <div
            className={classNames(styles.item, styles[size], {
              [styles.selected]: option.value === value,
            })}
            onClick={() => onSelect(option.value)}
          >
            <div className={styles.itemLabel}>
              {option.icon && (
                <Icon
                  className={styles.itemIcon}
                  name={option.icon}
                  size={18}
                />
              )}
              <p className="t-body2">{option.label}</p>
            </div>
            {option.value === value && <Icon size={18} name="RiCheckLine" />}
          </div>
        </Fragment>
      ))}
      {!isLastGroup && <div className={styles.separator} />}
    </>
  );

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
        {options.length === 0 ? (
          <div className={classNames(styles.item, styles[size])}>
            {noOptionsMessage}
          </div>
        ) : Array.isArray(options[0]) ? (
          (options as Option[][]).map((optionGroup, index) =>
            renderOptions(optionGroup, index === options.length - 1),
          )
        ) : (
          renderOptions(options as Option[], true)
        )}
      </div>
    </div>
  );
};

export default DropDownMenu;
