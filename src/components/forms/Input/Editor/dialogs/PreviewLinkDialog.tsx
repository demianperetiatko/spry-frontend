import React from 'react';
import { Dialog } from 'components';
import { Button } from 'components/forms';
import { usePromiseModal } from '@prezly/react-promise-modal';
import { LinkData } from '../EditorHelpers';

import styles from '../Editor.module.scss';

type PreviewLinkDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (result: { action: 'edit' | 'remove' }) => void;
} & Omit<LinkData, 'title'>;

export function PreviewLinkDialog({
  isOpen,
  text,
  url,
  onClose,
  onSubmit,
}: PreviewLinkDialogProps) {
  const dialogActions = (
    <>
      <Button variant="secondary" onClick={() => onSubmit({ action: 'edit' })}>
        Edit
      </Button>
      <Button variant="dark" onClick={() => onSubmit({ action: 'remove' })}>
        Delete
      </Button>
    </>
  );

  return (
    <Dialog
      isOpen={isOpen}
      width="500px"
      title={text}
      onDismiss={onClose}
      dialogActions={dialogActions}
    >
      <div className={styles.previewContent}>
        <a href={url} target="_blank" rel="noopener noreferrer">
          {url}
        </a>
      </div>
    </Dialog>
  );
}

export const usePreviewLinkDialog = () => {
  return usePromiseModal<
    { action: 'edit' | 'remove' },
    { text: string; url: string }
  >(({ show, onDismiss, onSubmit, text, url }) => (
    <PreviewLinkDialog
      isOpen={show}
      text={text}
      url={url}
      onClose={onDismiss}
      onSubmit={onSubmit}
    />
  ));
};
