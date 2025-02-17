import { CostSettings } from 'globals/services/organizationService';

export const getCostLabel = (costSettingsData?: CostSettings): string => {
  if (!costSettingsData) return 'Cost';
  if (costSettingsData.cost_is_active === false) return 'Cost (Disabled)';
  return `Cost per ${costSettingsData?.cost_period} ${
    costSettingsData?.cost_type === 'average' ? '(Average)' : ''
  }`;
};
