import React from 'react';
import { createPortal } from 'react-dom';
import { useTooltipPortal } from 'globals/hooks';

export type ChartTooltipPortalProps = {
  active?: boolean;
  coordinate?: { x: number; y: number };
  children: React.ReactNode;
};

export const ChartTooltipPortal = ({
  active = false,
  coordinate,
  children,
}: ChartTooltipPortalProps) => {
  const { tooltipRef, tooltipPos, hasInitialPosition, mounted } =
    useTooltipPortal(active, coordinate);

  if (!mounted || !active) return null;

  return createPortal(
    <div
      ref={tooltipRef}
      style={{
        position: 'fixed',
        top: tooltipPos.y,
        left: tooltipPos.x,
        pointerEvents: 'none',
        zIndex: 9999, // Ensure it's above everything
        opacity: hasInitialPosition ? 1 : 0, // Keep invisible until we snap to mouse
      }}
    >
      {children}
    </div>,
    document.body,
  );
};
