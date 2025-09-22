import { useConfirmDialog } from 'components/Dialog/ConfirmDialog';
import { useEffect, useCallback, useState } from 'react';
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

  const handleConfirm = useCallback(async () => {
    const confirmed = await confirmNavigation();
    if (confirmed) {
      try {
        await onConfirm();
        setBlockedNavigation(null);
        blocker.proceed?.();
      } catch (error) {
        setBlockedNavigation(null);
        blocker.reset?.();
      }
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
