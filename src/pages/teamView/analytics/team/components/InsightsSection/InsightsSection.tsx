import React from 'react';
import { TeamInsights } from '../../TeamInsights/TeamInsights';
import NoItemsCallout from '../../../emptyStates/NoItemsCallout/NoItemsCallout';
import { useContent } from 'globals/hooks/useContent';
import { useNavigate } from 'react-router-dom';
import styles from '../../AnalyticsPage.module.scss';

interface InsightsSectionProps {
  teamActivityQuery: any;
  insightType: any;
  onTypeChange: (type: any) => void;
  sortConfig: any;
  onSort: (key: any, direction: any) => void;
  teamsList: any[];
}

export const InsightsSection: React.FC<InsightsSectionProps> = ({
  teamActivityQuery,
  insightType,
  onTypeChange,
  sortConfig,
  onSort,
  teamsList,
}) => {
  const { getContent } = useContent();
  const navigate = useNavigate();

  return (
    <TeamInsights
      data={teamActivityQuery.data || []}
      insightType={insightType}
      setInsightType={onTypeChange}
      sortConfig={sortConfig}
      onSort={onSort}
      isLoading={teamActivityQuery.isPending}
      customNoData={
        !teamsList.length
          ? {
              render: (
                <NoItemsCallout
                  className={styles.noTeamsCalloutInsights}
                  title={getContent('analytics.team.productivity.noTeamsTitle')}
                  message={getContent(
                    'analytics.team.productivity.noTeamsMessage',
                  )}
                  button={{
                    text: `${getContent(`analytics.team.filters.setUpTeamsBtn`)}`,
                    onClick: () => {
                      navigate('/settings/teams');
                    },
                  }}
                />
              ),
              tab: 'teams_collab',
            }
          : undefined
      }
    />
  );
};
