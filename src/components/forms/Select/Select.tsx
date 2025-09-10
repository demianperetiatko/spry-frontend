import styles from './Select.module.scss';
import {
  default as ReactSelect,
  Props,
  SingleValue,
  ActionMeta,
  OnChangeValue,
  SelectInstance,
} from 'react-select';
import {
  RiArrowDownSLine,
  RiCloseCircleLine,
  RiCloseLine,
} from '@remixicon/react';
import classNames from 'classnames';
import DefaultOption, { DefaultOptionProps } from './DefaultOption';
import { GroupBase } from 'react-select';
import { useRef } from 'react';

type SelectProps<
  Value = string | number,
  Option = DefaultOptionProps<Value>,
  IsMulti extends boolean = false,
  Group extends GroupBase<Option> = GroupBase<Option>,
> = Props<Option, IsMulti, Group> & {
  isError?: boolean;
  menuAlign?: 'left' | 'right';
};

export type SelectOptionProps<T> = DefaultOptionProps<T>;

export type SelectSingleValue<T> = SingleValue<DefaultOptionProps<T>>;

function Select<
  Value = string | number,
  Option extends DefaultOptionProps<Value> = DefaultOptionProps<Value>,
  IsMulti extends boolean = false,
  Group extends GroupBase<Option> = GroupBase<Option>,
>(props: SelectProps<Value, Option, IsMulti, Group>) {
  const selectRef = useRef<SelectInstance<Option, IsMulti, Group>>(null);

  const handleChange = (
    newValue: OnChangeValue<Option, IsMulti>,
    actionMeta: ActionMeta<Option>,
  ) => {
    if (props.onChange) {
      props.onChange(newValue, actionMeta);
    }

    if (selectRef.current && actionMeta.action === 'select-option') {
      selectRef.current.blur();
    }
  };

  return (
    <ReactSelect
      ref={selectRef}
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
        menu: () =>
          classNames(
            styles.menu,
            { [styles.right]: props.menuAlign === 'right' },
            { [styles.left]: props.menuAlign === 'left' },
          ),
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
      onChange={handleChange}
      components={{
        IndicatorSeparator: null,
        Option: DefaultOption<Value, Option, IsMulti, Group>,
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
        ClearIndicator: (props) => (
          <div {...props.innerProps} className={styles.clearIndicator}>
            <RiCloseCircleLine size={16} />
          </div>
        ),
        ...props.components,
      }}
    />
  );
}

export default Select;
