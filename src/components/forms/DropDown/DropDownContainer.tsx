import React, { FC } from 'react';
import classNames from 'classnames';
import styles from './DropDown.module.scss';

interface DropdownContainerProps {
  width?: string;
  children: React.ReactNode;
}

const DropDownContainer: FC<DropdownContainerProps> = ({
  width = '100%',
  children,
}) => (
  <div
    className={classNames(styles['dropdown--container'])}
    style={{ width: width }}
  >
    {children}
  </div>
);

export default DropDownContainer;
