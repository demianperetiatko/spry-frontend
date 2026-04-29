import { useConfirmDialog } from 'components/Dialog/ConfirmDialog';
import { useContent } from 'globals/hooks/useContent';

export const useMeetingsCostsDialogs = () => {
  const { getContent } = useContent();

  const submitDialog = useConfirmDialog({
    title: getContent('settings.meetingsCosts.dialogs.saveTitle'),
    content: getContent('settings.meetingsCosts.dialogs.saveContent'),
    confirmButtonText: getContent('settings.meetingsCosts.dialogs.saveButton'),
    cancelButtonText: getContent(
      'settings.meetingsCosts.dialogs.discardButton',
    ),
  });

  const deactivateDialog = useConfirmDialog({
    title: getContent('settings.meetingsCosts.dialogs.deactivateTitle'),
    content: getContent('settings.meetingsCosts.dialogs.deactivateContent'),
    confirmButtonText: getContent(
      'settings.meetingsCosts.dialogs.deactivateButton',
    ),
    cancelButtonText: getContent('common.global.buttons.cancel'),
  });

  return { submitDialog, deactivateDialog };
};
