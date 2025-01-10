import React, { FC, Fragment } from 'react';
import classNames from 'classnames';
import Icon from '../Icon';
import styles from './DropDown.module.scss';

type Option = {
  value: string;
  label: string;
  icon?: string;
};

type DropDownMenuProps = {
  value: string;
  options: Option[][] | Option[];
  onSelect: (value: string) => void;
  size?: 'small' | 'medium' | 'large';
  align?: 'left' | 'right';
  direction?: 'up' | 'down';
  noOptionsMessage?: string;
  className?: string;
};

const DropDownMenu: FC<DropDownMenuProps> = ({
  value = '',
  options = [],
  onSelect,
  size = 'medium',
  align = 'right',
  direction = 'down',
  noOptionsMessage = 'No options available',
  className,
}) => {
  const renderOptions = (optionGroup: Option[], isLastGroup: boolean) => (
    <>
      {optionGroup.map((option, index) => (
        <Fragment key={option.value}>
          <div
            className={classNames(
              styles['dropdown--block--item'],
              styles[`dropdown--block--item--${size}`],
              {
                [styles['dropdown--block--item--select']]:
                  option.value === value,
              },
            )}
            onClick={() => onSelect(option.value)}
          >
            <div className={styles['dropdown--block--item--label']}>
              {option.icon && (
                <Icon
                  className={styles['dropdown--block--item--label--icon']}
                  name={option.icon}
                  size={18}
                />
              )}
              <p className={'t-body2'}>{option.label}</p>
            </div>
            {option.value === value && <Icon size={18} name="RiCheckLine" />}
          </div>
        </Fragment>
      ))}
      {!isLastGroup && <div className={styles.separator}></div>}
    </>
  );

  return (
    <div
      className={classNames(
        styles['dropdown--container'],
        styles[align],
        styles[direction],
        className,
      )}
    >
      <div className={styles['dropdown--block']}>
        {options.length === 0 ? (
          <div
            className={classNames(
              styles['dropdown--block--item'],
              styles[`dropdown--block--item--${size}`],
            )}
          >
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
