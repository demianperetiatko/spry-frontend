import React, { FC, Fragment } from 'react';
import classNames from 'classnames';
import Icon from '../Icon';
import styles from './DropDown.module.scss';

interface Option {
  value: string;
  label: string;
  icon?: string;
}

interface DropdownBlockProps {
  value: string;
  options: Option[];
  onSelect: (value: string) => void;
  highlightSelected?: boolean;
  size?: 'small' | 'medium' | 'large';
}

const DropdownBlock: FC<DropdownBlockProps> = ({
  value = '',
  options = [],
  onSelect,
  highlightSelected = false,
  size = 'medium',
}) => {
  const selectedOption = options.filter((option) => option.value === value);
  const otherOptions = options.filter((option) => option.value !== value);

  const sortedOptions = highlightSelected
    ? [...selectedOption, ...otherOptions]
    : options;

  return (
    <div className={styles['dropdown--block']}>
      {options.length > 0 &&
        sortedOptions.map((option, index) => (
          <Fragment key={index}>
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
    </div>
  );
};

export default DropdownBlock;
