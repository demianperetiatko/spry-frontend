import React from 'react';
import { Button } from 'components/forms';

type NoContentPanelProps = {
  title: string;
  subtitle?: string;
  buttonTitle?: string;
  action: () => void;
};

export default function NoContentPanel({
  title,
  subtitle,
  buttonTitle,
  action,
}: NoContentPanelProps): JSX.Element {
  const showButton = buttonTitle && typeof action === 'function';
  return (
    <div className="max-w-118 p-8 rounded-lg mx-auto text-center box-border border border-neutral-30 flex flex-col items-center justify-around">
      <p className="t-body1 font-medium m-0">{title}</p>
      <p className="t-body2 text-neutral-60 mt-2 mb-0">{subtitle}</p>
      {showButton && (
        <Button className="mt-6" variant="primary" onClick={action}>
          {buttonTitle}
        </Button>
      )}
    </div>
  );
}
