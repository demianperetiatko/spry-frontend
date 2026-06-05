import {
  default as ReactSelect,
  Props,
  SingleValue,
  ActionMeta,
  OnChangeValue,
  SelectInstance,
  components,
} from 'react-select';
import {
  RiArrowDownSLine,
  RiCloseCircleLine,
  RiCloseLine,
} from '@remixicon/react';
import classNames from 'classnames';
import DefaultOption, { DefaultOptionProps } from './DefaultOption';
import { GroupBase } from 'react-select';
import React, { useRef } from 'react';

type SelectProps<
  Value = string | number,
  Option = DefaultOptionProps<Value>,
  IsMulti extends boolean = false,
  Group extends GroupBase<Option> = GroupBase<Option>,
> = Props<Option, IsMulti, Group> & {
  isError?: boolean;
  menuAlign?: 'left' | 'right';
  scrollThreshold?: number;
};

export type SelectOptionProps<T> = DefaultOptionProps<T>;

export type SelectSingleValue<T> = SingleValue<DefaultOptionProps<T>>;

const getOptionsCount = (options: any): number => {
  if (!options) return 0;
  if (!Array.isArray(options)) return 0;
  return options.reduce((count, option) => {
    if (
      option &&
      typeof option === 'object' &&
      'options' in option &&
      Array.isArray(option.options)
    ) {
      return count + option.options.length;
    }
    return count + 1;
  }, 0);
};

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

  const optionsCount = getOptionsCount(props.options);
  const scrollThreshold = props.scrollThreshold ?? 20;
  const shouldScroll = optionsCount > scrollThreshold;

  const customStyles = props.styles || {};
  const mergedStyles = {
    ...customStyles,
    control: (base: any, state: any) => {
      const customControl = customStyles.control;
      const baseWithOverrides = {
        ...base,
        minHeight: '32px',
        boxShadow: 'none',
      };
      return customControl
        ? customControl(baseWithOverrides, state)
        : baseWithOverrides;
    },
    menuPortal: (base: any, state: any) => {
      const customMenuPortal = customStyles.menuPortal;
      const baseWithOverrides = {
        ...base,
        zIndex: 9999,
        pointerEvents: 'auto',
      };
      return customMenuPortal
        ? customMenuPortal(baseWithOverrides, state)
        : baseWithOverrides;
    },
    menuList: (base: any, state: any) => {
      const customMenuList = customStyles.menuList;
      const baseWithOverrides = {
        ...base,
        maxHeight: shouldScroll ? props.maxMenuHeight || '400px' : 'none',
      };
      return customMenuList
        ? customMenuList(baseWithOverrides, state)
        : baseWithOverrides;
    },
  };

  return (
    <ReactSelect
      ref={selectRef}
      unstyled
      {...props}
      menuPortalTarget={
        props.menuPortalTarget !== undefined
          ? props.menuPortalTarget
          : typeof document !== 'undefined'
            ? document.body
            : null
      }
      styles={mergedStyles}
      classNames={{
        container: () => 'relative w-full',
        control: ({ isFocused }) =>
          classNames(
            'flex min-h-[32px] w-full items-center justify-between rounded-md border border-neutral-40 bg-transparent px-2 py-0.5 t-body2 shadow-sm transition-colors',
            isFocused && 'border-neutral-60 bg-neutral-0 outline-none',
            props.isError && 'border-red-60',
            !isFocused && 'hover:bg-neutral-15',
          ),
        placeholder: () => 't-body2 text-neutral-50',
        valueContainer: () => 'flex flex-wrap gap-1.5',
        input: () => 'm-0 p-0 t-body2',
        singleValue: () => 't-body2 text-neutral-90',
        menu: () =>
          classNames(
            'absolute z-50 min-w-full mt-1 overflow-hidden rounded-lg border border-neutral-20 bg-neutral-0 shadow-[0_2px_8px_rgba(0,0,0,0.2)] t-body2',
            props.menuAlign === 'right' ? 'right-0' : 'left-0',
          ),
        menuList: () =>
          classNames(
            'pt-[5px] pb-[5px] pr-1 pl-2 overflow-y-auto custom-scrollbar',
            shouldScroll ? 'max-h-[400px]' : 'max-h-none',
          ),
        group: () =>
          'border-b border-neutral-20 py-2 first:pt-0 last:border-b-0 last:pb-0',
        groupHeading: () =>
          'text-[11px] leading-[16px] font-medium m-0 px-2 text-neutral-50',
        option: ({ isSelected }) =>
          classNames(
            'flex cursor-pointer select-none items-center rounded px-2 py-1.5 t-body2 outline-none transition-colors w-full mb-1 last:mb-0',
            isSelected
              ? 'bg-neutral-20 text-neutral-80'
              : 'text-neutral-70 hover:bg-neutral-20 hover:text-neutral-90',
          ),
        multiValue: () =>
          'flex items-center rounded bg-neutral-25 px-0.5 py-0.5 text-neutral-70 text-[12px] leading-[16px]',
        multiValueLabel: () => 'font-medium px-1 text-[12px] leading-[16px]',
        multiValueRemove: () =>
          'flex items-center opacity-60 hover:opacity-100 cursor-pointer ml-1',
      }}
      onChange={handleChange}
      components={{
        IndicatorSeparator: null,
        Option: DefaultOption<Value, Option, IsMulti, Group>,
        MenuList: (props) => {
          const ref = React.useRef<HTMLDivElement | null>(null);

          React.useEffect(() => {
            const el = ref.current;
            if (!el) return;

            const handleScrollEvent = (e: Event) => {
              e.stopPropagation();
            };

            el.addEventListener('wheel', handleScrollEvent, { capture: true });
            el.addEventListener('touchmove', handleScrollEvent, {
              capture: true,
            });
            el.addEventListener('wheel', handleScrollEvent, { capture: false });
            el.addEventListener('touchmove', handleScrollEvent, {
              capture: false,
            });

            return () => {
              el.removeEventListener('wheel', handleScrollEvent, {
                capture: true,
              });
              el.removeEventListener('touchmove', handleScrollEvent, {
                capture: true,
              });
              el.removeEventListener('wheel', handleScrollEvent, {
                capture: false,
              });
              el.removeEventListener('touchmove', handleScrollEvent, {
                capture: false,
              });
            };
          }, []);

          return (
            <div ref={ref} style={{ display: 'contents' }}>
              <components.MenuList
                {...props}
                innerProps={
                  {
                    ...props.innerProps,
                    'data-scroll-lock-ignore': 'true',
                  } as any
                }
              />
            </div>
          );
        },
        MenuPortal: (props) => (
          <components.MenuPortal {...props}>
            <div data-scroll-lock-ignore="true">{props.children}</div>
          </components.MenuPortal>
        ),
        MultiValueRemove: (props) => {
          const data = props.data as DefaultOptionProps;
          return data.isFixed ? null : (
            <div
              {...props.innerProps}
              className="flex items-center opacity-60 hover:opacity-100 cursor-pointer text-neutral-70"
            >
              <RiCloseLine size={16} />
            </div>
          );
        },
        DropdownIndicator: () => (
          <div className="flex items-center pl-2 text-border">
            <RiArrowDownSLine size={18} />
          </div>
        ),
        ClearIndicator: (props) => (
          <div
            {...props.innerProps}
            className="flex items-center px-0.5 cursor-pointer text-neutral-60 hover:text-neutral-80"
          >
            <RiCloseCircleLine size={16} />
          </div>
        ),
        ...props.components,
      }}
    />
  );
}

export default Select;
