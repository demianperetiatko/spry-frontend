import React, { ReactElement } from 'react';
import { DropDownItemProps } from './DropDownItem';
type DropDownGroupProps = {
  children?:
    | ReactElement<DropDownItemProps>
    | ReactElement<DropDownItemProps>[]
    | null;
};

const DropDownGroup = ({
  children,
}: DropDownGroupProps): JSX.Element | null => {
  if (!children) return null;
  return (
    <div className="after:content-[''] after:border-b after:border-neutral-30 after:block after:m-2 last:after:hidden">
      {children}
    </div>
  );
};

export default DropDownGroup;
