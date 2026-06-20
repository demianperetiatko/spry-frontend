import React, { createContext, useContext, useState } from 'react';
import useSettings from 'globals/hooks/useSettings';

interface InsightsContextValue {
  isOpen: boolean;
  toggle: () => void;
  open: () => void;
  close: () => void;
  count: number;
  setCount: (n: number) => void;
  scopeLabel: string | null;
  setScopeLabel: (label: string | null) => void;
  scopePhotoUrl: string | null;
  setScopePhotoUrl: (url: string | null) => void;
  scopeIsSelf: boolean;
  setScopeIsSelf: (v: boolean) => void;
  scopeTeamId: string | null;
  setScopeTeamId: (id: string | null) => void;
}

const InsightsContext = createContext<InsightsContextValue>({
  isOpen: false,
  toggle: () => {},
  open: () => {},
  close: () => {},
  count: 0,
  setCount: () => {},
  scopeLabel: null,
  setScopeLabel: () => {},
  scopePhotoUrl: null,
  setScopePhotoUrl: () => {},
  scopeIsSelf: true,
  setScopeIsSelf: () => {},
  scopeTeamId: null,
  setScopeTeamId: () => {},
});

export const InsightsProvider = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useSettings<boolean>('INSIGHTS_OPEN', false);
  const [count, setCount] = useState(0);
  const [scopeLabel, setScopeLabel] = useState<string | null>(null);
  const [scopePhotoUrl, setScopePhotoUrl] = useState<string | null>(null);
  const [scopeIsSelf, setScopeIsSelf] = useState(true);
  const [scopeTeamId, setScopeTeamId] = useState<string | null>(null);

  return (
    <InsightsContext.Provider
      value={{
        isOpen,
        toggle: () => setIsOpen(!isOpen),
        open: () => setIsOpen(true),
        close: () => setIsOpen(false),
        count,
        setCount,
        scopeLabel,
        setScopeLabel,
        scopePhotoUrl,
        setScopePhotoUrl,
        scopeIsSelf,
        setScopeIsSelf,
        scopeTeamId,
        setScopeTeamId,
      }}
    >
      {children}
    </InsightsContext.Provider>
  );
};

export const useInsights = () => useContext(InsightsContext);
