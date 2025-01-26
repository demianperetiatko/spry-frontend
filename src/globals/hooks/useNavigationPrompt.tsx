import { useEffect, useCallback, useState } from 'react';
import { useBlocker, Location, NavigationType } from 'react-router-dom';

type NavigationPromptProps = {
  shouldBlock: boolean;
  confirmNavigation: () => Promise<any>;
};

type BlockerFunctionArgs = {
  currentLocation: Location;
  nextLocation: Location;
  historyAction: NavigationType;
};

function useNavigationPrompt({
  shouldBlock,
  confirmNavigation,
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

  useEffect(() => {
    if (blockedNavigation) {
      const handleConfirm = async () => {
        const confirmed = await confirmNavigation();
        if (confirmed) {
          setBlockedNavigation(null);
          console.log('confirmed');
          blocker.proceed?.();
        } else {
          setBlockedNavigation(null);
          console.log('not confirmed');
          blocker.reset?.();
        }
      };

      handleConfirm();
    }
  }, [blockedNavigation, blocker, confirmNavigation]);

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
