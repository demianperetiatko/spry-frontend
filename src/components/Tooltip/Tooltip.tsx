import React from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from 'components/ui/tooltip';

type TooltipWrapperProps = {
  children: React.ReactNode;
  overlay: React.ReactNode | (() => React.ReactNode);
  disabled?: boolean;
  placement?: string;
  mouseEnterDelay?: number;
  rootClassName?: string;
  // keep compatibility with old rc-tooltip props
  trigger?: string | string[];
};

const mapPlacement = (placement?: string) => {
  switch (placement) {
    case 'top':
      return { side: 'top' as const, align: 'center' as const };
    case 'topLeft':
      return { side: 'top' as const, align: 'start' as const };
    case 'topRight':
      return { side: 'top' as const, align: 'end' as const };
    case 'bottom':
      return { side: 'bottom' as const, align: 'center' as const };
    case 'bottomLeft':
      return { side: 'bottom' as const, align: 'start' as const };
    case 'bottomRight':
      return { side: 'bottom' as const, align: 'end' as const };
    case 'left':
      return { side: 'left' as const, align: 'center' as const };
    case 'leftTop':
      return { side: 'left' as const, align: 'start' as const };
    case 'leftBottom':
      return { side: 'left' as const, align: 'end' as const };
    case 'right':
      return { side: 'right' as const, align: 'center' as const };
    case 'rightTop':
      return { side: 'right' as const, align: 'start' as const };
    case 'rightBottom':
      return { side: 'right' as const, align: 'end' as const };
    default:
      return { side: 'top' as const, align: 'center' as const };
  }
};

const TooltipWrapper = ({
  children,
  overlay,
  disabled,
  placement = 'top',
  mouseEnterDelay = 0.2,
  rootClassName,
}: TooltipWrapperProps) => {
  if (disabled || !overlay) {
    return <>{children}</>;
  }

  const { side, align } = mapPlacement(placement);
  const resolvedOverlay = typeof overlay === 'function' ? overlay() : overlay;

  return (
    <TooltipProvider>
      <Tooltip delayDuration={mouseEnterDelay * 1000}>
        <TooltipTrigger asChild>
          {/*<span className="inline-block max-w-full"> TODO check and remove if everything is ok*/}
          {children}
          {/*</span>*/}
        </TooltipTrigger>
        <TooltipContent side={side} align={align} className={rootClassName}>
          {resolvedOverlay}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default TooltipWrapper;
