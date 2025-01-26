import React from 'react';
import styles from './CustomSelect.module.scss';
import Select from 'react-select';
import { RiArrowDownSLine } from '@remixicon/react';
import classNames from 'classnames';
import DefaultOption from './DefaultOption';

type CustomSelectProps = React.ComponentProps<typeof Select> & {
  error?: boolean;
};

const CustomSelect = (props: CustomSelectProps) => {
  return (
    <Select
      components={{
        IndicatorSeparator: null,
        Option: DefaultOption,
        DropdownIndicator: () => (
          <div className={styles.indicator}>
            <RiArrowDownSLine size={18} />
          </div>
        ),
      }}
      classNames={{
        container: () => styles.selectWrapper,
        control: ({ isFocused }) =>
          classNames(
            styles.control,
            isFocused && styles.focused,
            props.error && styles.error,
          ),
        placeholder: () => styles.placeholder,
        valueContainer: () => styles.valueContainer,
        menu: () => styles.menu,
        menuList: () => styles.menuList,
        group: () => styles.optionGroup,
        groupHeading: () => styles.groupHeading,
        input: () => styles.input,
        option: ({ isSelected }) =>
          classNames(styles.option, isSelected && styles.selected),
      }}
      {...props}
    />
  );
};

export default CustomSelect;
