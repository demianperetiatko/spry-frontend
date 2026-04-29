import React from 'react';
import { Label, Select } from 'components/forms';
import { ProductivityChart } from '../../../productivity/ProductivityChart/ProductivityChart';
import NoItemsCallout from '../../../emptyStates/NoItemsCallout/NoItemsCallout';
import { useContent } from 'globals/hooks/useContent';
import { useNavigate } from 'react-router-dom';
import { TeamProductivityParams } from 'globals/services/teamChartServiceTypes';
import { TeamSelectOption } from '../../hooks/useTeamAnalyticsFilters';
import styles from '../../AnalyticsPage.module.scss';

interface ProductivitySectionProps {
  teamProductivityQuery: any;
  currentOrgViewType: any;
  onOrgViewTypeChange: (option: any) => void;
  orgViewTypeOptions: any[];
  productivitySortOptions: any[];
  productivitySortBy: any;
  onProductivitySortChange: (option: any) => void;
  selectedTeam: TeamSelectOption | null;
  teamsList: any[];
}

export const ProductivitySection: React.FC<ProductivitySectionProps> = ({
  teamProductivityQuery,
  currentOrgViewType,
  onOrgViewTypeChange,
  orgViewTypeOptions,
  productivitySortOptions,
  productivitySortBy,
  onProductivitySortChange,
  selectedTeam,
  teamsList,
}) => {
  const { getContent } = useContent();
  const navigate = useNavigate();

  return (
    <div className={styles.mainChart}>
      <ProductivityChart
        productivity={teamProductivityQuery.data?.productivity}
        distribution={teamProductivityQuery.data?.data}
        isLoading={teamProductivityQuery.isLoading}
        productivityDistributionCustomContent={
          currentOrgViewType.value === 'teams' &&
          !teamProductivityQuery.data?.data?.length ? (
            <NoItemsCallout
              className={styles.noTeamsCallout}
              title={getContent('analytics.team.productivity.noTeamsTitle')}
              message={getContent('analytics.team.productivity.noTeamsMessage')}
              button={{
                text: `${getContent(`analytics.team.filters.setUpTeamsBtn`)}`,
                onClick: () => {
                  navigate('/settings/teams');
                },
              }}
            />
          ) : undefined
        }
        actions={
          <div className={styles.productivityActions}>
            {selectedTeam?.value === null && (
              <div className={styles.productivityActionsSelect}>
                <Label
                  text={getContent('analytics.team.productivity.listLabel')}
                  size="large"
                  className={styles.productivityActionsLabel}
                />
                <Select<TeamProductivityParams['list_type']>
                  options={orgViewTypeOptions}
                  value={currentOrgViewType}
                  onChange={onOrgViewTypeChange}
                  menuPlacement="bottom"
                  menuPosition="fixed"
                  isSearchable={false}
                  styles={{
                    control: (base) => ({
                      ...base,
                      minWidth: '140px',
                    }),
                  }}
                />
              </div>
            )}
            <div className={styles.productivityActionsSelect}>
              <Label
                text={getContent('analytics.team.productivity.sortLabel')}
                size="large"
                className={styles.productivityActionsLabel}
              />
              <Select<{
                sort_by: TeamProductivityParams['sort_by'];
                sort_order: TeamProductivityParams['sort_order'];
              }>
                options={productivitySortOptions}
                value={productivitySortOptions.find(
                  (option) =>
                    option.value.sort_by === productivitySortBy.sort_by &&
                    option.value.sort_order === productivitySortBy.sort_order,
                )}
                onChange={onProductivitySortChange}
                menuPlacement="bottom"
                menuPosition="fixed"
                isSearchable={false}
                menuAlign="right"
              />
            </div>
          </div>
        }
      />
    </div>
  );
};
