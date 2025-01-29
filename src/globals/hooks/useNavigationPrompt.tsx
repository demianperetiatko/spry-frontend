import { useEffect, useCallback, useState } from 'react';
import { useBlocker, Location, NavigationType } from 'react-router-dom';

type NavigationPromptProps = {
  shouldBlock: boolean;
  confirmNavigation: () => Promise<any>;
  onConfirm: () => void;
  onDismiss: () => void;
};

type BlockerFunctionArgs = {
  currentLocation: Location;
  nextLocation: Location;
  historyAction: NavigationType;
};

function useNavigationPrompt({
  shouldBlock,
  confirmNavigation,
  onConfirm,
  onDismiss,
}: NavigationPromptProps) {
  const [blockedNavigation, setBlockedNavigation] =
    useState<BlockerFunctionArgs | null>(null);

  const handleBlockedNavigation = useCallback(
    (args: BlockerFunctionArgs) => {
      if (!shouldBlock) return false;
      setBlockedNavigation(args);
      return true;
    },
    [shouldBlock],
  );

  const blocker = useBlocker(handleBlockedNavigation);

  const handleConfirm = useCallback(async () => {
    const confirmed = await confirmNavigation();
    if (confirmed) {
      onConfirm();
      setBlockedNavigation(null);
      blocker.proceed?.();
    } else {
      onDismiss();
      setBlockedNavigation(null);
      blocker.proceed?.();
    }
  }, [confirmNavigation, blocker, onConfirm, onDismiss]);

  useEffect(() => {
    if (blockedNavigation) {
      handleConfirm();
    }
  }, [blockedNavigation, handleConfirm]);

  useEffect(() => {
    if (!shouldBlock) {
      setBlockedNavigation(null);
      blocker.reset?.();
    }
    return () => {
      blocker.reset?.();
    };
  }, [shouldBlock, blocker]);

  const handleBeforeUnload = useCallback(
    (event: BeforeUnloadEvent) => {
      if (shouldBlock) {
        event.preventDefault();
        event.returnValue = '';
      }
    },
    [shouldBlock],
  );

  useEffect(() => {
    if (shouldBlock) {
      window.addEventListener('beforeunload', handleBeforeUnload);
    }
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [handleBeforeUnload, shouldBlock]);
}

export default useNavigationPrompt;
