import * as React from 'react';
import { cn } from 'globals/utils/cn';

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<'textarea'>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        'flex min-h-[80px] w-full bg-transparent outline-none transition-colors',
        'placeholder:text-neutral-50 disabled:cursor-not-allowed disabled:text-neutral-50',
        't-body2 resize-y',
        className,
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = 'Textarea';

export { Textarea };
