import { Member } from 'globals/types/Member';
import styles from './MeetingSlot.module.scss';

type MeetingMembersTooltipProps = {
  tooltipMembers: Member[];
};

const MAX_MEMBERS_TO_SHOW_IN_TOOLTIP = 8;

export const MeetingMembersTooltip = ({
  tooltipMembers,
}: MeetingMembersTooltipProps): JSX.Element => {
  if (tooltipMembers.length > MAX_MEMBERS_TO_SHOW_IN_TOOLTIP) {
    return (
      <div className={styles.avatarTooltipNames}>
        {tooltipMembers
          .slice(0, MAX_MEMBERS_TO_SHOW_IN_TOOLTIP)
          .map((tooltipMember) => (
            <div key={tooltipMember.id} className={styles.avatarTooltipName}>
              {tooltipMember.name || tooltipMember.email}
            </div>
          ))}
        <div className={styles.avatarTooltipName}>
          and {tooltipMembers.length - MAX_MEMBERS_TO_SHOW_IN_TOOLTIP} more...
        </div>
      </div>
    );
  }

  return (
    <div className={styles.avatarTooltipNames}>
      {tooltipMembers.map((member) => (
        <div key={member.id} className={styles.avatarTooltipName}>
          {member.name || member.email}
        </div>
      ))}
    </div>
  );
};
