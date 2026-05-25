import { Member } from 'globals/types/Member';
import { useContent } from 'globals/hooks/useContent';

type MeetingMembersTooltipProps = {
  tooltipMembers: Member[];
};

const MAX_MEMBERS_TO_SHOW_IN_TOOLTIP = 8;

export const MeetingMembersTooltip = ({
  tooltipMembers,
}: MeetingMembersTooltipProps): JSX.Element => {
  const { getContent } = useContent();

  if (tooltipMembers.length > MAX_MEMBERS_TO_SHOW_IN_TOOLTIP) {
    const moreCount = tooltipMembers.length - MAX_MEMBERS_TO_SHOW_IN_TOOLTIP;

    return (
      <div className="text-left">
        {tooltipMembers
          .slice(0, MAX_MEMBERS_TO_SHOW_IN_TOOLTIP)
          .map((tooltipMember) => (
            <div
              key={tooltipMember.id}
              className="t-helper text-neutral-15 py-0.5"
            >
              {tooltipMember.name || tooltipMember.email}
            </div>
          ))}
        <div className="t-helper text-neutral-15 py-0.5 opacity-70">
          {getContent('home.agenda.moreMembers', { count: moreCount })}
        </div>
      </div>
    );
  }

  return (
    <div className="text-left">
      {tooltipMembers.map((member) => (
        <div key={member.id} className="t-helper text-neutral-15 py-0.5">
          {member.name || member.email}
        </div>
      ))}
    </div>
  );
};
