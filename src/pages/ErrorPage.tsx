import React from 'react';
import { Link } from 'react-router-dom';
import { FallbackProps } from 'react-error-boundary';
import { Button } from '../components/ui/button';
import { useContent } from '../globals/hooks';
import { RiErrorWarningLine } from '@remixicon/react';

const ErrorPage = ({ resetErrorBoundary }: FallbackProps): JSX.Element => {
  const { getContent } = useContent();

  return (
    <div
      className={
        'flex flex-col items-center justify-center h-screen w-full gap-6'
      }
    >
      <div
        className={
          'flex items-center justify-center rounded-full bg-neutral-15 w-13 h-13 mb-2'
        }
      >
        <span className={'t-body2 font-bold text-neutral-50'}>
          <RiErrorWarningLine />
        </span>
      </div>
      <div className={'flex flex-col items-center gap-3'}>
        <h1 className={'text-2xl text-neutral-75'}>
          {getContent(`common.fallback.error.title`)}
        </h1>
        <p className={'t-body1 text-neutral-60'}>
          {getContent(`common.fallback.error.subtitle`)}
        </p>
      </div>
      <div className={'flex gap-3'}>
        <Button onClick={resetErrorBoundary} className={'h-10 px-4 py-3'}>
          <span className={'text-neutral-80! font-semibold! t-body1'}>
            {getContent(`common.fallback.actions.reload`)}
          </span>
        </Button>
        <Button asChild variant={'secondary'} className={'h-10 px-4 py-3'}>
          <Link to="/" className={'text-neutral-80! t-body1 font-semibold!'}>
            {getContent(`common.fallback.actions.home`)}
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default ErrorPage;
