import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { RiCloseLine } from '@remixicon/react';
import { cn } from 'globals/utils/cn';
import { Button } from 'components/ui/button';

const Drawer = DialogPrimitive.Root;
const DrawerTrigger = DialogPrimitive.Trigger;
const DrawerClose = DialogPrimitive.Close;
const DrawerPortal = DialogPrimitive.Portal;

interface DrawerContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  title?: string;
}

const DrawerContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  DrawerContentProps
>(({ className, children, title, ...props }, ref) => (
  <DrawerPortal>
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        'fixed right-0 top-[65px] z-50 h-[calc(100vh-65px)] w-[444px] bg-white border-l border-neutral-30 shadow-lg',
        'data-[state=open]:animate-in data-[state=closed]:animate-out',
        'data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right',
        'duration-200',
        className,
      )}
      {...props}
    >
      <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-30">
        <DialogPrimitive.Title className="text-base font-medium text-neutral-80 m-0">
          {title}
        </DialogPrimitive.Title>
        <DrawerClose asChild>
          <Button variant="tertiary" size="medium">
            <RiCloseLine size={18} />
          </Button>
        </DrawerClose>
      </div>
      <div className="p-6 overflow-y-auto h-[calc(100%-65px)]">{children}</div>
    </DialogPrimitive.Content>
  </DrawerPortal>
));
DrawerContent.displayName = 'DrawerContent';

export { Drawer, DrawerTrigger, DrawerClose, DrawerContent, DrawerPortal };
