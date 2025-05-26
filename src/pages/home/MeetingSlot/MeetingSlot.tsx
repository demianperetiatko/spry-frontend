import React from 'react';
import { RiStarFill } from '@remixicon/react';
import { parseISO, format } from 'date-fns';
import Avatar from 'components/Avatar/Avatar';
import TooltipWrapper from 'components/Tooltip/Tooltip';
import { Member } from 'globals/types/Member';
import classNames from 'classnames';
import { useProfile } from 'globals/hooks';

import styles from './MeetingSlot.module.scss';

export type MeetingSlotProps = {
  name: string;
  date: string;
  startTime?: string;
  endTime?: string;
  members?: Member[];
  className?: string;
  children?: React.ReactNode;
};

const MAX_AVATARS_TO_SHOW = 5;
const MAX_MEMBERS_TO_SHOW_IN_TOOLTIP = 8;

const MeetingSlot = ({
  name,
  date,
  startTime,
  endTime,
  members = [],
  className,
  children,
}: MeetingSlotProps) => {
  const { profile } = useProfile();

  const renderAvatars = () => {
    if (members.length === 0) return null;

    const visibleMembers = members.slice(0, MAX_AVATARS_TO_SHOW);
    const tooltipMembers = members.slice(MAX_AVATARS_TO_SHOW);

    const renderTooltipContent = (tooltipMembers: Member[]) => {
      if (tooltipMembers.length > MAX_MEMBERS_TO_SHOW_IN_TOOLTIP) {
        return (
          <div className={styles.avatarTooltipNames}>
            {tooltipMembers
              .slice(0, MAX_MEMBERS_TO_SHOW_IN_TOOLTIP)
              .map((tooltipMember) => (
                <div
                  key={tooltipMember.id}
                  className={styles.avatarTooltipName}
                >
                  {tooltipMember.name}
                </div>
              ))}
            <div className={styles.avatarTooltipName}>
              and {tooltipMembers.length - MAX_MEMBERS_TO_SHOW_IN_TOOLTIP}{' '}
              more...
            </div>
          </div>
        );
      }

      return (
        <div className={styles.avatarTooltipNames}>
          {tooltipMembers.map((member) => (
            <div key={member.id} className={styles.avatarTooltipName}>
              {member.name}
            </div>
          ))}
        </div>
      );
    };

    return (
      <div className={styles.meetingAvatars}>
        {visibleMembers.map((member) => (
          <TooltipWrapper key={member.id} overlay={member.name}>
            <div className={styles.avatarContainer}>
              <Avatar size="small" isRounded />
              {member.id === profile?.id && (
                <div className={styles.starBadge}>
                  <RiStarFill className={styles.starIcon} size={8} />
                </div>
              )}
            </div>
          </TooltipWrapper>
        ))}
        {tooltipMembers.length > 0 && (
          <TooltipWrapper overlay={renderTooltipContent(tooltipMembers)}>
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
              ? `${format(parseISO(startTime), 'h:mm a')} - ${format(
                  parseISO(endTime),
                  'h:mm a',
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
