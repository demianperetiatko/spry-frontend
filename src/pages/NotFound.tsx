import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { useContent } from '../globals/hooks';

const NotFound = (): JSX.Element => {
  const { getContent } = useContent();

  return (
    <div
      className={
        'flex flex-col items-center justify-center h-screen w-screen gap-6'
      }
    >
      <div
        className={
          'flex items-center justify-center rounded-full font-semibold! bg-neutral-15 w-13 h-13 mb-2'
        }
      >
        <span className={'t-body2 font-bold text-neutral-50'}>
          {getContent(`common.fallback.notFound.logo`)}
        </span>
      </div>
      <h1 className={'text-2xl font-semibold text-neutral-75'}>
        {getContent(`common.fallback.notFound.title`)}
      </h1>
      <Button asChild className={'h-10 px-4 py-3'}>
        <Link to="/" className={'text-neutral-80! font-semibold! t-body1'}>
          {getContent(`common.fallback.actions.home`)}
        </Link>
      </Button>
    </div>
  );
};

export default NotFound;
