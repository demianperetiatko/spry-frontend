import React, { useState } from 'react';
import styles from './DataTable.module.scss';
import { RiMore2Fill } from '@remixicon/react';
import DropDownMenu from 'components/forms/DropDown/DropDownMenu';
import TransparentButton from 'components/TransparentButton/TransparentButton';
import useOnClickOutside from 'globals/hooks/useOnClickOutside';

type RowActionsProps<T> = {
  item: T;
  actions: {
    label: string;
    handler: (item: T) => void;
  }[];
};

export const RowActions = <T extends Record<string, any>>({
  item,
  actions,
}: RowActionsProps<T>) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = React.createRef<HTMLDivElement>();
  useOnClickOutside(menuRef, () => setIsOpen(false));

  return (
    <div className={styles.rowActionsContainer} ref={menuRef}>
      <TransparentButton
        className={styles.moreButton}
        onClick={() => setIsOpen(!isOpen)}
      >
        <RiMore2Fill size={20} />
      </TransparentButton>
      {isOpen && (
        <DropDownMenu
          value=""
          className={styles.dropdown}
          options={actions.map((action) => ({
            value: action.label,
            label: action.label,
          }))}
          onSelect={(value) => {
            const action = actions.find((a) => a.label === value);
            setIsOpen(false);
            if (action) {
              action.handler(item);
            }
          }}
          size="medium"
        />
      )}
    </div>
  );
};
