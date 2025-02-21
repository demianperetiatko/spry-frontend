import React, { useEffect } from 'react';
import { Button } from 'components/forms';
import styles from './Dialog.module.scss';
import classNames from 'classnames';
import { useContentOverflow } from 'globals/utils/useContentOverflow';

export type DialogProps = {
  isOpen: boolean;
  title: string;
  onDismiss: () => void;
  children: React.ReactNode;
  width?: string;
  dialogActions?: React.ReactNode;
  contentClassName?: string;
  contentBorderBottom?: boolean;
};

const Dialog: React.FC<DialogProps> = ({
  isOpen = true,
  title,
  onDismiss,
  children,
  width = 'auto',
  dialogActions,
  contentClassName,
  contentBorderBottom,
}) => {
  const contentRef = React.useRef<HTMLDivElement>(null);
  const { hasOverflowTop, hasOverflowBottom } = useContentOverflow(contentRef);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onDismiss();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onDismiss]);

  const dialogContentClassNames = classNames(
    styles.dialogContent,
    contentClassName,
    {
      [styles.borderTop]: hasOverflowTop,
      [styles.borderBottom]: hasOverflowBottom || contentBorderBottom,
    },
  );

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.dialogBox} style={{ width }}>
        <div className={styles.dialogTitle}>
          <h4>{title}</h4>
          <Button
            icon="RiCloseLine"
            variant="tertiary"
            size="small"
            onClick={onDismiss}
          />
        </div>
        <div className={dialogContentClassNames} ref={contentRef}>
          {children}
        </div>
        {dialogActions && (
          <div className={styles.dialogControl}>{dialogActions}</div>
        )}
      </div>
    </div>
  );
};

export default Dialog;
