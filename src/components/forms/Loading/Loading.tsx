import React from 'react';
import classNames from 'classnames';

type LoadingProps = {
  isLoading: boolean;
  wrapperClassName?: string;
  overlay?: boolean;
};

const Loading = ({
  isLoading,
  wrapperClassName,
  overlay = false,
}: LoadingProps): JSX.Element | null => {
  if (!isLoading) return null;

  const loader = (
    <div
      className={classNames(
        'flex justify-center items-center',
        wrapperClassName,
      )}
    >
      <div className="w-15 h-15 border-8 border-neutral-20 border-t-yellow-50 rounded-full animate-spin" />
    </div>
  );

  return overlay ? (
    <div className="fixed top-0 left-0 w-full h-full bg-neutral-70/30 flex justify-center items-center z-1000">
      {loader}
    </div>
  ) : (
    loader
  );
};

export default Loading;
