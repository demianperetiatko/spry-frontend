import { useState, useEffect, useRef } from 'react';

type Coordinate = { x: number; y: number };

export const useTooltipPortal = (
  active: boolean = false,
  coordinate?: Coordinate,
) => {
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [hasInitialPosition, setHasInitialPosition] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    if (!active) {
      setHasInitialPosition(false);
      return;
    }
    if (!mounted) return;

    const handleThemeTooltipMove = (e: MouseEvent) => {
      let x = e.clientX;
      let y = e.clientY - 20;

      if (tooltipRef.current) {
        const rect = tooltipRef.current.getBoundingClientRect();

        x = e.clientX - rect.width / 2;

        if (y - rect.height < 0) {
          y = e.clientY + 20;
        } else {
          y = e.clientY - rect.height - 20;
        }

        if (x < 0) {
          x = 10;
        } else if (x + rect.width > window.innerWidth) {
          x = window.innerWidth - rect.width - 10;
        }
      }

      setTooltipPos({ x, y });
      setHasInitialPosition(true);
    };

    if (
      !hasInitialPosition &&
      coordinate &&
      coordinate.x !== undefined &&
      coordinate.y !== undefined
    ) {
      const rect = tooltipRef.current?.getBoundingClientRect() || {
        width: 0,
        height: 0,
      };
      const initialX = coordinate.x - rect.width / 2;
      const initialY = coordinate.y - rect.height - 20;
      setTooltipPos({ x: initialX, y: initialY });
      setHasInitialPosition(true);
    }

    window.addEventListener('mousemove', handleThemeTooltipMove);
    return () => {
      window.removeEventListener('mousemove', handleThemeTooltipMove);
    };
  }, [active, mounted, coordinate, hasInitialPosition]);

  return { tooltipRef, tooltipPos, hasInitialPosition, mounted };
};
