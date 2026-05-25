import React from 'react';

const MeetingSlotSkeleton = () => (
  <div className="flex items-center justify-between border border-neutral-30 rounded-lg p-4">
    <div className="flex flex-col gap-1">
      <div className="shimmer-medium w-45 h-4 rounded" />
      <div className="flex flex-row items-center gap-4">
        <div className="shimmer-medium w-50 h-3.5 rounded" />
        <div className="flex items-center">
          {Array.from({ length: 3 }, (_, i) => (
            <div
              key={i}
              className="shimmer-medium w-6 h-6 rounded-full border-2 border-neutral-0 -ml-1.5 first:ml-0"
            />
          ))}
        </div>
      </div>
    </div>
    <div className="shimmer-medium w-25 h-8 rounded" />
  </div>
);

const AgendaReadinessSceleton = () => {
  return (
    <>
      <div className="flex flex-col">
        <div className="shimmer-medium w-20 h-3 mb-2 rounded" />
        <div className="flex flex-col gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <MeetingSlotSkeleton key={i} />
          ))}
        </div>
      </div>
    </>
  );
};

export default AgendaReadinessSceleton;
