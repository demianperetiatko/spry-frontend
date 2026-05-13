import React from 'react';
import { RiStarFill } from '@remixicon/react';
import { parseISO, format } from 'date-fns';
import Avatar from 'components/Avatar/Avatar';
import TooltipWrapper from 'components/Tooltip/Tooltip';
import { Member } from 'globals/types/Member';
import { cn } from 'globals/utils/cn';
import { MeetingMembersTooltip } from './MeetingMembersTooltip';

export type MeetingSlotProps = {
  name: string;
  date: string;
  startTime?: string;
  endTime?: string;
  members?: Member[];
  organizer?: Member;
  className?: string;
  children?: React.ReactNode;
};

const MAX_AVATARS_TO_SHOW = 5;

const MeetingSlot = ({
  name,
  date,
  startTime,
  endTime,
  members = [],
  organizer,
  className,
  children,
}: MeetingSlotProps) => {
  const renderAvatars = () => {
    if (members.length === 0) return null;

    const sortedMembers = [...members].sort((member) =>
      organizer && member.email === organizer.email ? -1 : 0,
    );

    const visibleMembers = sortedMembers.slice(0, MAX_AVATARS_TO_SHOW);
    const tooltipMembers = sortedMembers.slice(MAX_AVATARS_TO_SHOW);

    const renderMemberAvatar = (member: Member) => (
      <TooltipWrapper key={member.id} overlay={member.name || member.email}>
        <div className="relative border-2 border-neutral-0 rounded-full -ml-1.5 first:ml-0">
          <Avatar
            size="small"
            isRounded
            name={member.name}
            src={member.photo_url}
          />
          {organizer && member.email === organizer.email && (
            <div className="absolute -top-0.5 -left-0.5 w-2.25 h-2.25 rounded-full flex items-center justify-center bg-neutral-0 z-1">
              <RiStarFill className="text-yellow-50" size={8} />
            </div>
          )}
        </div>
      </TooltipWrapper>
    );

    return (
      <div className="flex items-center">
        {visibleMembers.map((member) => renderMemberAvatar(member))}
        {tooltipMembers.length === 1 && renderMemberAvatar(tooltipMembers[0])}
        {tooltipMembers.length > 1 && (
          <TooltipWrapper
            overlay={<MeetingMembersTooltip tooltipMembers={tooltipMembers} />}
          >
            <div className="relative border-2 border-neutral-0 rounded-full -ml-1.5 first:ml-0">
              <Avatar
                size="small"
                isRounded
                customContent={
                  <div className="text-[9px] leading-3.5 font-medium text-neutral-70 cursor-default">
                    +{tooltipMembers.length}
                  </div>
                }
              />
            </div>
          </TooltipWrapper>
        )}
      </div>
    );
  };

  return (
    <div
      className={cn(
        'flex items-center justify-between border border-neutral-30 rounded-lg p-4',
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <div className="t-body2 font-medium! text-neutral-75">{name}</div>
        <div className="flex flex-row items-center gap-4">
          <div className="t-helper text-neutral-60">
            {format(parseISO(date), 'MMM d, yyyy')} ·{' '}
            {startTime && endTime
              ? `${format(parseISO(startTime), 'h:mm aaa')} - ${format(
                  parseISO(endTime),
                  'h:mm aaa',
                )}`
              : ''}
          </div>
          {renderAvatars()}
        </div>
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
};

export default MeetingSlot;
