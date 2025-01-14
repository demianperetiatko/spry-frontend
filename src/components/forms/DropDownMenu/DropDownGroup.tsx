import React, { ReactElement } from 'react';
import { DropDownItemProps } from './DropDownItem';
import styles from './DropDownMenu.module.scss';

type DropDownGroupProps = {
  showSeparator?: boolean;
  children?:
    | ReactElement<DropDownItemProps>
    | ReactElement<DropDownItemProps>[]
    | null;
};

const DropDownGroup: React.FC<DropDownGroupProps> = ({
  showSeparator = false,
  children,
}): JSX.Element | null => {
  if (!children) return null;
  return (
    <div className={styles.dropdownGroup}>
      {children}
      {showSeparator && <div className={styles.separator} />}
    </div>
  );
};

export default DropDownGroup;
