import { useConfirmDialog } from 'components/Dialog/ConfirmDialog';
import { useEffect, useCallback, useState, useRef } from 'react';
import { useBlocker, Location, NavigationType } from 'react-router-dom';

type NavigationPromptProps = {
  shouldBlock: boolean;
  onConfirm: () => void | Promise<void>;
  onDismiss: () => void;
  title?: string;
  content?: string;
  confirmButtonText?: string;
  cancelButtonText?: string;
};

type BlockerFunctionArgs = {
  currentLocation: Location;
  nextLocation: Location;
  historyAction: NavigationType;
};

function useNavigationPrompt({
  shouldBlock,
  onConfirm,
  onDismiss,
  title = 'Save changes?',
  content = 'Do you want to save changes?',
  confirmButtonText = 'Save',
  cancelButtonText = 'Discard changes',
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

  const { modal: confirmNavigateDialog, invoke: confirmNavigation } =
    useConfirmDialog({
      title,
      content,
      confirmButtonText,
      cancelButtonText,
    });

  const dialogInvokedRef = useRef(false);

  useEffect(() => {
    if (blockedNavigation && !dialogInvokedRef.current) {
      dialogInvokedRef.current = true;

      confirmNavigation().then((confirmed) => {
        dialogInvokedRef.current = false;

        if (confirmed) {
          Promise.resolve(onConfirm())
            .then(() => {
              blocker.proceed?.();
            })
            .catch(() => {
              blocker.reset?.();
            })
            .finally(() => {
              setBlockedNavigation(null);
            });
        } else {
          onDismiss();
          blocker.proceed?.();
          setBlockedNavigation(null);
        }
      });
    }
  }, [blockedNavigation, confirmNavigation, blocker, onConfirm, onDismiss]);

  useEffect(() => {
    if (blocker.state === 'blocked' && !shouldBlock) {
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

  return {
    confirmNavigateDialog,
    confirmNavigation,
  };
}

export default useNavigationPrompt;
