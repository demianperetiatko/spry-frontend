import React from 'react';
import { RiLightbulbLine } from '@remixicon/react';
import { useInsights } from 'globals/context/InsightsContext';

const InsightsButton = (): JSX.Element | null => {
  const { isOpen, toggle, count } = useInsights();
  if (isOpen) return null;

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-1.5 h-8 px-3 rounded-[6px] bg-neutral-25 text-neutral-80 text-[14px] font-medium leading-4 tracking-[0.119px] whitespace-nowrap hover:bg-neutral-30 transition-colors"
    >
      <RiLightbulbLine size={15} />
      Insights
    </button>
  );
};

export default InsightsButton;
