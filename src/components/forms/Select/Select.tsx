import React from 'react';
import styles from './Select.module.scss';
import { default as ReactSelect } from 'react-select';
import { RiArrowDownSLine, RiCloseLine } from '@remixicon/react';
import classNames from 'classnames';
import DefaultOption, { DefaultOptionProps } from './DefaultOption';

type SelectProps<T> = React.ComponentProps<typeof ReactSelect> & {
  isError?: boolean;
  options: SelectOption<T>[] | { label?: string; options: SelectOption<T>[] }[];
};

export type SelectOption<T> = {
  label: string;
  value: T;
};

const Select = <T extends string | number>({
  options,
  ...props
}: SelectProps<T>) => {
  return (
    <ReactSelect
      classNames={{
        container: () => styles.selectWrapper,
        control: ({ isFocused }) =>
          classNames(
            styles.control,
            isFocused && styles.focused,
            props.isError && styles.error,
          ),
        placeholder: () => styles.placeholder,
        valueContainer: () => styles.valueContainer,
        menu: () => styles.menu,
        menuList: () => styles.menuList,
        group: () => styles.optionGroup,
        groupHeading: () => styles.groupHeading,
        input: () => styles.input,
        multiValue: () => styles.multiValue,
        multiValueLabel: () => styles.multiValueLabel,
        option: ({ isSelected }) =>
          classNames(styles.option, isSelected && styles.selected),
      }}
      {...props}
      options={options}
      components={{
        IndicatorSeparator: null,
        Option: DefaultOption,
        MultiValueRemove: (props) => {
          const data = props.data as DefaultOptionProps;
          return data.isFixed ? null : (
            <div {...props.innerProps} className={styles.multiValueRemove}>
              <RiCloseLine size={16} />
            </div>
          );
        },
        DropdownIndicator: () => (
          <div className={styles.indicator}>
            <RiArrowDownSLine size={18} />
          </div>
        ),
        ...props.components,
      }}
    />
  );
};

export default Select;
