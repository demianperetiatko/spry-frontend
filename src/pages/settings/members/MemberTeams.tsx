import TooltipWrapper from 'components/Tooltip/Tooltip';
import { MemberTeam } from 'globals/types/Member';
import React from 'react';
import styles from './MembersPage.module.scss';

export default function MemberTeams({ teams }: { teams: MemberTeam[] }) {
  if (!teams || teams.length === 0) {
    return <span className={styles.truncateText}>-</span>;
  }

  if (teams.length === 1) {
    return <span className={styles.truncateText}>{teams[0].team_name}</span>;
  }

  const tooltipContent = () => (
    <ul className={styles.teamsList}>
      {teams.map((team) => (
        <li key={team.team_id}>{team.team_name}</li>
      ))}
    </ul>
  );

  return (
    <TooltipWrapper
      overlay={tooltipContent}
      rootClassName={styles.teamsTooltip}
    >
      <span className={styles.teamCount}>{teams.length} teams</span>
    </TooltipWrapper>
  );
}
