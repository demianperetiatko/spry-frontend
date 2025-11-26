import React from 'react';
import { RiStarFill } from '@remixicon/react';
import { parseISO, format } from 'date-fns';
import Avatar from 'components/Avatar/Avatar';
import TooltipWrapper from 'components/Tooltip/Tooltip';
import { Member } from 'globals/types/Member';
import classNames from 'classnames';
import { MeetingMembersTooltip } from './MeetingMembersTooltip';

import styles from './MeetingSlot.module.scss';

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
        <div className={styles.avatarContainer}>
          <Avatar
            size="small"
            isRounded
            name={member.name}
            src={member.photo_url}
          />
          {organizer && member.email === organizer.email && (
            <div className={styles.starBadge}>
              <RiStarFill className={styles.starIcon} size={8} />
            </div>
          )}
        </div>
      </TooltipWrapper>
    );

    return (
      <div className={styles.meetingAvatars}>
        {visibleMembers.map((member) => renderMemberAvatar(member))}
        {tooltipMembers.length === 1 && renderMemberAvatar(tooltipMembers[0])}
        {tooltipMembers.length > 1 && (
          <TooltipWrapper
            overlay={<MeetingMembersTooltip tooltipMembers={tooltipMembers} />}
            rootClassName={styles.avatarMembersTooltip}
          >
            <div className={styles.avatarContainer}>
              <Avatar
                size="small"
                isRounded
                customContent={
                  <div className={styles.avatarCounterText}>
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
    <div className={classNames(styles.meetingSlot, className)}>
      <div className={styles.meetingInfo}>
        <div className={styles.meetingName}>{name}</div>
        <div className={styles.meetingContent}>
          <div className={styles.meetingMeta}>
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
      {children && <div className={styles.meetingAction}>{children}</div>}
    </div>
  );
};

export default MeetingSlot;
