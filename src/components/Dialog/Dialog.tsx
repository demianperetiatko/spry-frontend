import React from 'react';
import { Button } from 'components/forms';
import styles from './Dialog.module.scss';

export type DialogProps = {
  isOpen?: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  width?: string;
  dialogActions?: React.ReactNode;
};

const Dialog: React.FC<DialogProps> = ({
  isOpen = true,
  title,
  onClose,
  children,
  width = 'auto',
  dialogActions,
}) => {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.dialogBox} style={{ width }}>
        <div className={styles.dialogTitle}>
          <h4>{title}</h4>
          <div className={styles.buttonOverlay}>
            <Button
              icon="RiCloseLine"
              variant="tertiary"
              size="small"
              onClick={onClose}
            />
          </div>
        </div>
        <div className={styles.dialogBody}>{children}</div>
        {dialogActions && (
          <div className={styles.dialogControl}>{dialogActions}</div>
        )}
      </div>
    </div>
  );
};

export default Dialog;
