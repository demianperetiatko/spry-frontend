import React from 'react';
import classNames from 'classnames';

type DividerProps = {
  className?: string;
};

const Divider = ({ className }: DividerProps) => {
  return (
    <hr className={classNames('h-px bg-neutral-30 border-none', className)} />
  );
};

export default Divider;
