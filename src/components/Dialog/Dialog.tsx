import React from 'react';
import { cn } from 'globals/utils/cn';
import { useContentOverflow } from 'globals/utils/useContentOverflow';
import {
  Dialog as DialogRoot,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from 'components/ui/dialog';
import { Button } from 'components/ui/button';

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

const Dialog = ({
  isOpen = true,
  title,
  onDismiss,
  children,
  width = 'auto',
  dialogActions,
  contentClassName,
  contentBorderBottom,
}: DialogProps) => {
  const contentRef = React.useRef<HTMLDivElement>(null);
  const { hasOverflowTop, hasOverflowBottom } = useContentOverflow(contentRef);

  return (
    <DialogRoot open={isOpen} onOpenChange={(open) => !open && onDismiss()}>
      <DialogContent
        className={cn('p-0', width !== 'auto' && `w-[${width}] max-w-none`)}
        style={width !== 'auto' ? { width } : undefined}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogClose asChild>
            <Button
              variant="tertiary"
              size="small"
              icon="RiCloseLine"
              onClick={onDismiss}
            />
          </DialogClose>
        </DialogHeader>

        <div
          ref={contentRef}
          className={cn(
            'px-6 py-4 overflow-y-auto max-h-[calc(100vh-250px)]',
            hasOverflowTop && 'border-t border-neutral-25',
            (hasOverflowBottom || contentBorderBottom) &&
              'border-b border-neutral-25',
            contentClassName,
          )}
        >
          {children}
        </div>

        {dialogActions && (
          <div className="flex justify-end gap-3 p-4 px-6 bg-neutral-0 shrink-0">
            {dialogActions}
          </div>
        )}
      </DialogContent>
    </DialogRoot>
  );
};

export default Dialog;
