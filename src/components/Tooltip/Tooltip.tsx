import React from 'react';
import Tooltip from 'rc-tooltip';
import { TooltipProps } from 'rc-tooltip/lib/Tooltip';
import 'rc-tooltip/assets/bootstrap_white.css';
import styles from './Tooltip.module.scss';

type TooltipWrapperProps = TooltipProps & {
  children: React.ReactNode;
};

const TooltipWrapper = ({ children, ...props }: TooltipWrapperProps) => {
  return (
    <Tooltip
      showArrow={false}
      placement="top"
      mouseEnterDelay={0.2}
      {...props}
      classNames={{
        body: styles.tooltipContainer,
      }}
    >
      {children}
    </Tooltip>
  );
};

export default TooltipWrapper;
